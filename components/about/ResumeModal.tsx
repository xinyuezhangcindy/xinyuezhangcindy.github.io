"use client";

import { useState, useEffect, useRef } from "react";
import { X, Send, CheckCircle, AlertCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

// ─────────────────────────────────────────────────────────────
// RESUME REQUEST EMAIL CONFIGURATION
//
// This component collects a visitor's email and sends them:
//   1. A copy of your resume (as a link or attachment)
//   2. A short automated introduction from you
//
// To activate sending, integrate one of these options:
//
// Option A — EmailJS (recommended, free, no backend):
//   1. Sign up at emailjs.com
//   2. Create an email template with variables: {{to_email}}, {{sender_name}}
//   3. npm install @emailjs/browser
//   4. Replace the stub below with:
//        import emailjs from '@emailjs/browser'
//        await emailjs.send(
//          'YOUR_SERVICE_ID',
//          'YOUR_TEMPLATE_ID',
//          { to_email: email, sender_name: siteConfig.name, resume_url: RESUME_URL },
//          'YOUR_PUBLIC_KEY'
//        )
//
// Option B — Google Apps Script webhook:
//   1. Create a Google Sheet + Apps Script that sends Gmail on form submit
//   2. Deploy as web app, get the URL
//   3. Replace the stub below with a fetch() POST to that URL
//
// ─────────────────────────────────────────────────────────────
const RESUME_URL = ""; // TODO: add your hosted resume URL once uploaded
const INTRO_MESSAGE = `Hi there,

Thanks for your interest! I'm Cindy Zhang — an economics and data science graduate from Claremont McKenna College with a background spanning economic consulting, healthtech PM, policy research, and entrepreneurship.

I've attached my resume for your reference. Feel free to reach out at ${siteConfig.email} — I'd love to connect.

Best,
Cindy`;

async function sendResumeEmail(toEmail: string): Promise<void> {
  // ── STUB — replace with your chosen email service ──────────────
  // EmailJS example (uncomment after installing @emailjs/browser):
  //
  // const emailjs = (await import('@emailjs/browser')).default
  // await emailjs.send('SERVICE_ID', 'TEMPLATE_ID', {
  //   to_email:      toEmail,
  //   sender_name:   siteConfig.name,
  //   sender_email:  siteConfig.email,
  //   resume_url:    RESUME_URL,
  //   intro_message: INTRO_MESSAGE,
  // }, 'PUBLIC_KEY')
  //
  // ─────────────────────────────────────────────────────────────
  console.log("Resume requested by:", toEmail);
  console.log("Resume URL:", RESUME_URL);
  console.log("Message:", INTRO_MESSAGE);

  // Temporary fallback: open a mailto draft so the user can send it manually
  const subject = encodeURIComponent("Resume — Cindy Zhang");
  const body = encodeURIComponent(INTRO_MESSAGE + (RESUME_URL ? `\n\nResume: ${RESUME_URL}` : ""));
  window.open(`mailto:${toEmail}?subject=${subject}&body=${body}`, "_blank");
}

interface Props {
  onClose: () => void;
}

export default function ResumeModal({ onClose }: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input on open; close on ESC
  useEffect(() => {
    inputRef.current?.focus();
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setStatus("sending");
    try {
      await sendResumeEmail(email);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    // Backdrop
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 relative">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted hover:text-foreground transition-colors"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        {status === "sent" ? (
          <div className="text-center py-4">
            <CheckCircle size={40} className="mx-auto text-green-500 mb-3" />
            <h3 className="font-serif text-xl text-foreground mb-2">On its way!</h3>
            <p className="text-sm text-muted">
              Check your inbox at <span className="text-foreground font-medium">{email}</span>.
            </p>
            <button
              onClick={onClose}
              className="mt-5 text-sm text-muted hover:text-accent transition-colors"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <h3 className="font-serif text-xl text-foreground mb-1">Request my resume</h3>
            <p className="text-sm text-muted mb-5 leading-relaxed">
              Enter your email and I&apos;ll send over my resume along with a short intro.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                ref={inputRef}
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(""); }}
                className="w-full px-4 py-2.5 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition bg-white text-foreground placeholder:text-muted"
                disabled={status === "sending"}
              />

              {error && (
                <p className="flex items-center gap-1.5 text-xs text-red-500">
                  <AlertCircle size={12} /> {error}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending" || !email}
                className="w-full flex items-center justify-center gap-2 bg-accent text-white text-sm font-medium py-2.5 rounded-lg hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {status === "sending" ? (
                  "Sending…"
                ) : (
                  <>
                    <Send size={14} />
                    Send me the resume
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
