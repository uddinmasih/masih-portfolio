export const CONTACT_LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  subject: { min: 3, max: 120 },
  message: { min: 20, max: 1200 },
} as const;

export type ContactField = "name" | "email" | "subject" | "message";

export type ContactErrors = Partial<Record<ContactField | "form", string>>;

export type ContactData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactValidationResult =
  | { ok: true; data: ContactData; isSpam: boolean }
  | { ok: false; errors: ContactErrors };

const CONTROL_CHARS = /[\u0000-\u001F\u007F]/g;
const SINGLE_LINE_CONTROL = /[\r\n\t]+/g;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const URL_PATTERN = /(https?:\/\/|www\.)\S+/gi;

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function cleanSingleLine(value: string, max: number): string {
  return value.replace(SINGLE_LINE_CONTROL, " ").replace(CONTROL_CHARS, "").slice(0, max + 1);
}

function cleanMessage(value: string, max: number): string {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .slice(0, max + 1);
}

export function validateContact(input: unknown): ContactValidationResult {
  const payload =
    typeof input === "object" && input !== null ? (input as Record<string, unknown>) : {};

  const name = cleanSingleLine(asTrimmedString(payload.name), CONTACT_LIMITS.name.max);
  const email = cleanSingleLine(asTrimmedString(payload.email).toLowerCase(), CONTACT_LIMITS.email.max);
  const subject = cleanSingleLine(asTrimmedString(payload.subject), CONTACT_LIMITS.subject.max);
  const message = cleanMessage(asTrimmedString(payload.message), CONTACT_LIMITS.message.max);

  // Honeypot field: real users never see or fill this.
  const isSpam = asTrimmedString(payload.website).length > 0;

  const errors: ContactErrors = {};

  if (name.length < CONTACT_LIMITS.name.min) {
    errors.name = "Please enter your full name (at least 2 characters).";
  } else if (name.length > CONTACT_LIMITS.name.max) {
    errors.name = `Name must be ${CONTACT_LIMITS.name.max} characters or fewer.`;
  } else if (!/\p{L}/u.test(name)) {
    errors.name = "Please enter a valid name.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > CONTACT_LIMITS.email.max || !EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address, e.g. name@example.com.";
  }

  if (subject.length < CONTACT_LIMITS.subject.min) {
    errors.subject = "Please add a short subject (at least 3 characters).";
  } else if (subject.length > CONTACT_LIMITS.subject.max) {
    errors.subject = `Subject must be ${CONTACT_LIMITS.subject.max} characters or fewer.`;
  }

  if (message.length < CONTACT_LIMITS.message.min) {
    errors.message = `Please write a message of at least ${CONTACT_LIMITS.message.min} characters.`;
  } else if (message.length > CONTACT_LIMITS.message.max) {
    errors.message = `Message must be ${CONTACT_LIMITS.message.max} characters or fewer.`;
  } else {
    const linkCount = message.match(URL_PATTERN)?.length ?? 0;
    if (linkCount > 2) {
      errors.message = "Please limit links in your message to two.";
    }
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: { name, email, subject, message },
    isSpam,
  };
}

/**
 * Checks how long ago the form was rendered. Bots that submit instantly are rejected.
 * Returns true when the timing looks human.
 */
export function hasHumanTiming(startedAt: unknown): boolean {
  if (typeof startedAt !== "number" || !Number.isFinite(startedAt)) return false;
  const elapsed = Date.now() - startedAt;
  return elapsed >= 2500 && elapsed <= 1000 * 60 * 60 * 24;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
