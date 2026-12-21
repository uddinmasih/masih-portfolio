import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { escapeHtml, hasHumanTiming, validateContact, type ContactData } from "@/lib/contact";
import { checkRateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SUCCESS_MESSAGE =
  "Thanks for reaching out! Your message has been sent — I'll get back to you soon.";

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  return `contact:${ip}`;
}

function buildEmail(data: ContactData) {
  const text = [
    "New enquiry from the portfolio contact form",
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Subject: ${data.subject}`,
    "",
    "Message:",
    data.message,
    "",
    "—",
    "Sent from masihuddin.dev contact form",
  ].join("\n");

  const html = `
  <div style="font-family:Inter,Arial,sans-serif;line-height:1.6;color:#111827;max-width:600px">
    <h2 style="font-size:18px;margin:0 0 16px">New enquiry from your portfolio</h2>
    <p style="margin:0 0 4px"><strong>Name:</strong> ${escapeHtml(data.name)}</p>
    <p style="margin:0 0 4px"><strong>Email:</strong> ${escapeHtml(data.email)}</p>
    <p style="margin:0 0 16px"><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
    <div style="padding:16px;border:1px solid #e5e7eb;border-radius:8px;background:#f9fafb;white-space:pre-wrap">${escapeHtml(data.message)}</div>
    <p style="margin:16px 0 0;font-size:12px;color:#6b7280">Sent from the portfolio contact form. Reply directly to this email to respond to ${escapeHtml(data.name)}.</p>
  </div>`.trim();

  return { text, html };
}

async function saveToLocalFile(data: ContactData): Promise<void> {
  const directory = path.join(process.cwd(), ".data");
  const file = path.join(directory, "contact-messages.jsonl");
  await mkdir(directory, { recursive: true, mode: 0o700 });
  await appendFile(
    file,
    `${JSON.stringify({ ...data, receivedAt: new Date().toISOString() })}\n`,
    { encoding: "utf8", mode: 0o600 },
  );
}

async function sendWithResend(data: ContactData): Promise<{ ok: true } | { ok: false; detail: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim() || "uddinmasih882@gmail.com";

  if (!apiKey || !from) {
    return { ok: false, detail: "Resend environment variables are incomplete." };
  }

  const { text, html } = buildEmail(data);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `Portfolio enquiry — ${data.subject}`,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      const detail = (await response.text()).slice(0, 300);
      return { ok: false, detail: `Resend responded with ${response.status}: ${detail}` };
    }
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      detail: error instanceof Error ? error.message : "Unknown email delivery error",
    };
  }
}

export async function POST(request: Request) {
  const rate = checkRateLimit(getClientKey(request));
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: "Too many messages sent from this connection. Please try again a little later.",
      },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } },
    );
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > 16 * 1024) {
    return NextResponse.json(
      { ok: false, message: "That message is too large to send. Please keep it under 1,200 characters." },
      { status: 413 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request. Please refresh the page and try again." },
      { status: 400 },
    );
  }

  const result = validateContact(payload);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, message: "Please check the highlighted fields and try again.", errors: result.errors },
      { status: 422 },
    );
  }

  // Honeypot was filled: pretend everything is fine, but drop the message.
  if (result.isSpam) {
    return NextResponse.json({ ok: true, message: SUCCESS_MESSAGE });
  }

  const startedAt =
    typeof payload === "object" && payload !== null
      ? (payload as Record<string, unknown>).startedAt
      : undefined;
  if (!hasHumanTiming(startedAt)) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please take a moment to review your message, then try sending it again.",
        errors: { form: "Please take a moment to review your message, then try sending it again." },
      },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();

  if (apiKey) {
    const delivery = await sendWithResend(result.data);
    if (delivery.ok) {
      return NextResponse.json({ ok: true, message: SUCCESS_MESSAGE });
    }
    console.error("[contact] Email delivery failed:", delivery.detail);
    return NextResponse.json(
      {
        ok: false,
        message: `Something went wrong while sending your message. Please try again or email me directly.`,
      },
      { status: 502 },
    );
  }

  const fileFallbackEnabled =
    process.env.NODE_ENV !== "production" || process.env.CONTACT_FILE_FALLBACK === "true";

  if (fileFallbackEnabled) {
    try {
      await saveToLocalFile(result.data);
    } catch (error) {
      console.error("[contact] Could not persist message:", error);
      return NextResponse.json(
        { ok: false, message: "Something went wrong while saving your message. Please try again." },
        { status: 500 },
      );
    }
    return NextResponse.json({ ok: true, message: SUCCESS_MESSAGE });
  }

  return NextResponse.json(
    {
      ok: false,
      message:
        "The contact form isn't fully configured yet. Please email me directly and I'll get back to you.",
    },
    { status: 503 },
  );
}

export function GET() {
  return NextResponse.json(
    { ok: false, message: "Method not allowed." },
    { status: 405, headers: { Allow: "POST" } },
  );
}

