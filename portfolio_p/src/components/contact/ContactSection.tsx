"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { withBasePath } from "@/lib/assetPath";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

interface ContactSectionProps {
  onFormInteract?: () => void;
}

export function ContactSection({ onFormInteract }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [deliveryMode, setDeliveryMode] = useState<"endpoint" | "mailto">("mailto");
  const formEndpoint = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT?.trim() || "";

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Collaboration from ${name.trim() || "Visitor"}`
  )}&body=${encodeURIComponent(
    `${message.trim()}\n\nFrom: ${name.trim()} (${email.trim()})`
  )}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim() || sending) return;

    setSending(true);
    setErrorMsg(null);
    try {
      if (formEndpoint) {
        const res = await fetch(formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
          }),
        });
        const data = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          success?: boolean;
          error?: string;
          message?: string;
        };
        if (!res.ok || data.ok === false || data.success === false) {
          throw new Error(data.error || data.message || "Failed to send message.");
        }
        setDeliveryMode("endpoint");
        setSubmitted(true);
        onFormInteract?.();
      } else {
        setDeliveryMode("mailto");
        setSubmitted(true);
        onFormInteract?.();
        window.location.href = mailtoHref;
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Unable to send message right now. Please try direct email."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl px-5 pb-20 pt-24 sm:px-8 lg:px-12"
    >
      <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7C3AED]">
            Contact &amp; Hiring
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#241C15] sm:text-4xl">
            Get in Touch
          </h2>
        </div>
        <p className="max-w-md text-[15px] leading-relaxed text-[#241C15]/75">
          Available for Python/Django backend roles, computer vision systems, and agentic AI projects.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Direct Contact Links & Resume */}
        <div className="lg:col-span-5">
          <div className="glass-purple rounded-2xl p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-[#241C15]">
              Direct Contact
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-[#241C15]/80">
              Reach me by email, phone, LinkedIn, or GitHub, or download my full PDF resume.
            </p>

            <div className="mt-5 space-y-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="card-interactive flex items-center justify-between rounded-xl border border-[#7C3AED]/20 bg-white px-4 py-3 text-[15px] font-semibold text-[#241C15]"
              >
                <span className="flex items-center gap-3 truncate">
                  <Mail className="h-4 w-4 shrink-0 text-[#7C3AED]" />
                  <span className="truncate">{PROFILE.email}</span>
                </span>
                <span className="font-mono text-xs text-[#7C3AED]">Email</span>
              </a>

              <a
                href={`tel:${PROFILE.phone}`}
                className="card-interactive flex items-center justify-between rounded-xl border border-[#7C3AED]/20 bg-white px-4 py-3 text-[15px] font-semibold text-[#241C15]"
              >
                <span className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#7C3AED]" />
                  {PROFILE.phone}
                </span>
                <span className="font-mono text-xs text-[#7C3AED]">Call</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="card-interactive flex items-center justify-between rounded-xl border border-[#7C3AED]/20 bg-white px-4 py-3 text-[15px] font-semibold text-[#241C15]"
              >
                <span className="flex items-center gap-3 truncate">
                  <LinkedInIcon className="h-4 w-4 shrink-0 text-[#7C3AED]" />
                  <span className="truncate">vaibhav-jaybhaye-a9a10b25b</span>
                </span>
                <span className="font-mono text-xs text-[#7C3AED]">LinkedIn</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="card-interactive flex items-center justify-between rounded-xl border border-[#7C3AED]/20 bg-white px-4 py-3 text-[15px] font-semibold text-[#241C15]"
              >
                <span className="flex items-center gap-3 truncate">
                  <GitHubIcon className="h-4 w-4 shrink-0 text-[#7C3AED]" />
                  <span className="truncate">vaibhavjaybhaye09</span>
                </span>
                <span className="font-mono text-xs text-[#7C3AED]">GitHub</span>
              </a>

              <div className="flex items-center justify-between rounded-xl border border-[#7C3AED]/20 bg-white px-4 py-3 text-[15px] font-semibold text-[#241C15]">
                <span className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-[#7C3AED]" />
                  {PROFILE.location}
                </span>
                <span className="font-mono text-xs text-[#7C3AED]">IST</span>
              </div>
            </div>

            <a
              href={withBasePath(PROFILE.resumePath)}
              download="Vaibhav_Jaybhaye_Resume.pdf"
              className="btn-primary mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl font-display text-[15px] font-bold"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
          <h3 className="font-display text-xl font-bold text-[#241C15]">
            Send a Message
          </h3>
          <p className="mt-1 text-[15px] text-[#241C15]/75">
            Messages deliver straight to {PROFILE.email}.
          </p>

          {submitted ? (
            <div className="mt-6 rounded-xl border border-[#7C3AED]/30 bg-[#F3E8FF] p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#7C3AED]" />
              <h4 className="mt-3 font-display text-lg font-bold text-[#241C15]">
                {deliveryMode === "endpoint"
                  ? "Message Sent to Vaibhav"
                  : "Email Draft Ready"}
              </h4>
              <p className="mt-1.5 text-[15px] text-[#241C15]/80">
                {deliveryMode === "endpoint" ? (
                  <>
                    Your inquiry from {email} has been delivered to {PROFILE.email}.
                  </>
                ) : (
                  <>
                    Your default email app should open a pre-filled message to{" "}
                    {PROFILE.email}. If it didn&apos;t open automatically,{" "}
                    <a
                      href={mailtoHref}
                      className="font-semibold text-[#7C3AED] underline"
                    >
                      click here to open your email app
                    </a>
                    .
                  </>
                )}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setErrorMsg(null);
                  setName("");
                  setEmail("");
                  setMessage("");
                }}
                className="btn-primary mt-5 inline-flex h-11 items-center rounded-xl px-5 font-display text-sm font-bold"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {errorMsg && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-red-400/50 bg-red-50 px-4 py-3 text-sm text-red-800">
                  <span className="flex items-center gap-2 font-medium">
                    <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                    {errorMsg}
                  </span>
                  <a
                    href={mailtoHref}
                    className="font-mono text-xs font-bold text-[#7C3AED] underline"
                  >
                    Open Email App
                  </a>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-semibold text-[#241C15]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-[#241C15]/18 bg-[#F6F6F4] px-4 py-3 text-[15px] text-[#241C15] placeholder:text-[#241C15]/45 focus:border-[#7C3AED] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-semibold text-[#241C15]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-[#241C15]/18 bg-[#F6F6F4] px-4 py-3 text-[15px] text-[#241C15] placeholder:text-[#241C15]/45 focus:border-[#7C3AED] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-semibold text-[#241C15]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Role details, project scope, or collaboration message"
                  className="w-full rounded-xl border border-[#241C15]/18 bg-[#F6F6F4] px-4 py-3 text-[15px] text-[#241C15] placeholder:text-[#241C15]/45 focus:border-[#7C3AED] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="btn-primary inline-flex h-12 items-center gap-2 rounded-xl px-6 font-display text-[15px] font-bold disabled:cursor-not-allowed disabled:opacity-65"
              >
                {sending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Grounded Footer */}
      <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-[#241C15]/12 pt-8 text-sm text-[#241C15]/75 sm:flex-row sm:items-center">
        <div>
          <span className="font-display font-bold text-[#241C15]">
            {PROFILE.name}
          </span>{" "}
          • {PROFILE.location}
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <a href="#hero" className="hover:text-[#241C15]">
            Home
          </a>
          <a href="#about" className="hover:text-[#241C15]">
            About
          </a>
          <a href="#skills" className="hover:text-[#241C15]">
            Skills
          </a>
          <a href="#projects" className="hover:text-[#241C15]">
            Projects
          </a>
          <a href={`mailto:${PROFILE.email}`} className="hover:text-[#241C15]">
            {PROFILE.email}
          </a>
        </div>
      </footer>
    </section>
  );
}
