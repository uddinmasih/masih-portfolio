"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  CircleAlert,
  CheckCircle2,
  Clock,
  Copy,
  LoaderCircle,
  Lock,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { GithubIcon, HackerRankIcon, LinkedinIcon } from "@/components/icons";
import { siteConfig, socialLinks } from "@/content/profile";
import { CONTACT_LIMITS, validateContact, type ContactErrors, type ContactField } from "@/lib/contact";

type FormState = Record<ContactField | "website", string>;
type Status = "idle" | "submitting" | "success" | "error";

const emptyForm: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

const fieldOrder: ContactField[] = ["name", "email", "subject", "message"];

export function Contact() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [sentTo, setSentTo] = useState<{ name: string; email: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const startedAtRef = useRef<number>(0);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    startedAtRef.current = Date.now();
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    if (errors[name as ContactField]) {
      setErrors((previous) => ({ ...previous, [name]: undefined, form: undefined }));
    }
    if (status === "error") setStatus("idle");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard access denied — the mailto link still works.
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const payload = { ...form, startedAt: startedAtRef.current };
    const localValidation = validateContact(payload);

    if (!localValidation.ok) {
      setErrors(localValidation.errors);
      setStatus("idle");
      const firstInvalid = fieldOrder.find((field) => localValidation.errors[field]);
      if (firstInvalid) {
        document.getElementById(firstInvalid)?.focus();
      }
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      let data: {
        ok?: boolean;
        message?: string;
        errors?: ContactErrors;
      } = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (response.ok && data.ok) {
        setSentTo({ name: form.name.trim(), email: form.email.trim() });
        setForm(emptyForm);
        setErrors({});
        setStatus("success");
        startedAtRef.current = Date.now();
        return;
      }

      if (data.errors && Object.keys(data.errors).length > 0) {
        setErrors(data.errors);
      } else {
        setErrors({
          form: data.message || "Something went wrong while sending your message. Please try again.",
        });
      }
      setStatus("error");

      const firstInvalid = fieldOrder.find((field) => data.errors?.[field]);
      if (firstInvalid) document.getElementById(firstInvalid)?.focus();
    } catch {
      setErrors({
        form: "Couldn't reach the server. Please check your connection and try again, or email me directly.",
      });
      setStatus("error");
    }
  };

  const resetForNewMessage = () => {
    setSentTo(null);
    setErrors({});
    setStatus("idle");
    startedAtRef.current = Date.now();
    setForm(emptyForm);
  };

  const fieldDescribedBy = (field: ContactField) => (errors[field] ? `${field}-error` : undefined);

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__grid">
          <div className="contact__intro">
            <p className="eyebrow">
              <span className="eyebrow__index">06</span>
              <span className="eyebrow__line" aria-hidden="true" />
              Contact
            </p>
            <h2 id="contact-title" className="contact__title">
              Let&apos;s build something <span className="text-gradient">meaningful together.</span>
            </h2>
            <p className="contact__lead">
              Whether you&apos;re hiring for an internship, looking for a collaborator, or have a
              project idea in mind — I&apos;d love to hear about it. Tell me a little about what
              you&apos;re building and how I can help.
            </p>

            <div className="contact__details">
              <div className="contact-method contact-method--email">
                <span className="contact-method__icon" aria-hidden="true">
                  <Mail size={19} />
                </span>
                <div className="contact-method__body">
                  <span className="mono-label">Email</span>
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </div>
                <button
                  type="button"
                  className="copy-button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? "Email address copied" : "Copy email address"}
                >
                  {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                  <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <div className="contact-method">
                <span className="contact-method__icon" aria-hidden="true">
                  <MapPin size={19} />
                </span>
                <div className="contact-method__body">
                  <span className="mono-label">Location</span>
                  <strong>{siteConfig.location}</strong>
                </div>
              </div>

              <div className="contact-method">
                <span className="contact-method__icon" aria-hidden="true">
                  <Clock size={19} />
                </span>
                <div className="contact-method__body">
                  <span className="mono-label">Availability</span>
                  <strong>{siteConfig.availability}</strong>
                </div>
              </div>
            </div>

            <div className="contact__socials">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost btn--small"
              >
                <GithubIcon size={15} /> GitHub
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost btn--small"
              >
                <LinkedinIcon size={15} /> LinkedIn
              </a>
              <a
                href={socialLinks.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost btn--small"
              >
                <HackerRankIcon size={15} /> HackerRank
              </a>
            </div>
          </div>

          <div className="contact__form-wrap">
            <div className="contact-form-card">
              <div className="contact-form-card__glow" aria-hidden="true" />

              {status === "success" && sentTo ? (
                <div className="contact-success" role="status">
                  <span className="contact-success__icon" aria-hidden="true">
                    <CheckCircle2 size={30} />
                  </span>
                  <span className="mono-label">Message sent</span>
                  <h3>Thank you, {sentTo.name.split(" ")[0]}!</h3>
                  <p>
                    Your message is on its way. I&apos;ll get back to you at{" "}
                    <strong>{sentTo.email}</strong> as soon as I can.
                  </p>
                  <button type="button" className="btn btn--ghost" onClick={resetForNewMessage}>
                    Send another message
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="contact-form__head">
                    <div>
                      <span className="mono-label">Start a conversation</span>
                      <h3>Send a message</h3>
                    </div>
                    <span className="contact-form__reply">
                      <span className="status-pill__dot" aria-hidden="true" />
                      Open to opportunities
                    </span>
                  </div>

                  {errors.form ? (
                    <div className="form-alert" role="alert">
                      <CircleAlert size={17} aria-hidden="true" />
                      <p>{errors.form}</p>
                    </div>
                  ) : null}

                  <div className="form-row">
                    <div className="field">
                      <label htmlFor="name">
                        Full name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        required
                        maxLength={CONTACT_LIMITS.name.max}
                        value={form.name}
                        onChange={handleChange}
                        aria-invalid={errors.name ? true : undefined}
                        aria-describedby={fieldDescribedBy("name")}
                        className={errors.name ? "has-error" : undefined}
                      />
                      {errors.name ? (
                        <p className="field__error" id="name-error">
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div className="field">
                      <label htmlFor="email">
                        Email address <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        placeholder="you@company.com"
                        required
                        maxLength={CONTACT_LIMITS.email.max}
                        value={form.email}
                        onChange={handleChange}
                        aria-invalid={errors.email ? true : undefined}
                        aria-describedby={fieldDescribedBy("email")}
                        className={errors.email ? "has-error" : undefined}
                      />
                      {errors.email ? (
                        <p className="field__error" id="email-error">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="subject">
                      Subject <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="Internship opportunity, project collaboration…"
                      required
                      maxLength={CONTACT_LIMITS.subject.max}
                      value={form.subject}
                      onChange={handleChange}
                      aria-invalid={errors.subject ? true : undefined}
                      aria-describedby={fieldDescribedBy("subject")}
                      className={errors.subject ? "has-error" : undefined}
                    />
                    {errors.subject ? (
                      <p className="field__error" id="subject-error">
                        {errors.subject}
                      </p>
                    ) : null}
                  </div>

                  <div className="field">
                    <div className="field__label-row">
                      <label htmlFor="message">
                        Message <span aria-hidden="true">*</span>
                      </label>
                      <span className="field__counter" aria-hidden="true">
                        {form.message.length} / {CONTACT_LIMITS.message.max}
                      </span>
                    </div>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="Tell me a little about the opportunity, project, or idea…"
                      required
                      maxLength={CONTACT_LIMITS.message.max}
                      value={form.message}
                      onChange={handleChange}
                      aria-invalid={errors.message ? true : undefined}
                      aria-describedby={fieldDescribedBy("message")}
                      className={errors.message ? "has-error" : undefined}
                    />
                    {errors.message ? (
                      <p className="field__error" id="message-error">
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  {/* Honeypot — hidden from people and assistive tech, tempting to bots. */}
                  <div className="hp-field" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={handleChange}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn--primary btn--lg contact-form__submit"
                    disabled={status === "submitting"}
                  >
                    {status === "submitting" ? (
                      <>
                        <LoaderCircle size={18} className="spin" aria-hidden="true" />
                        Sending message…
                      </>
                    ) : (
                      <>
                        Send message
                        <Send size={17} aria-hidden="true" />
                      </>
                    )}
                  </button>

                  <p className="contact-form__privacy">
                    <Lock size={13} aria-hidden="true" />
                    Your details are only used to respond to your enquiry. No spam, no sharing, ever.
                  </p>
                </form>
              )}
            </div>

            <p className="contact__direct">
              Prefer email? Write directly to{" "}
              <a href={`mailto:${siteConfig.email}`} className="inline-link">
                {siteConfig.email} <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
