import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, MessageCircle, CheckCircle2, Loader2 } from "lucide-react";
import { CONTACT_EMAIL, WEB3FORMS_ACCESS_KEY, getWhatsAppUrl } from "@/data/portfolio";

export function Contact() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [brand, setBrand] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [submitFailed, setSubmitFailed] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setValidationError(null);
    setSubmitFailed(false);

    // Honeypot check: silently ignore automated spam submissions
    if (botcheck.trim()) {
      return;
    }

    const fullName = [firstName.trim(), lastName.trim()].filter(Boolean).join(" ");
    if (!fullName) {
      setValidationError("Please enter your name.");
      return;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setValidationError("Please enter a valid email address.");
      return;
    }

    const trimmedMessage = message.trim();
    if (!trimmedMessage) {
      setValidationError("Please enter a message.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: fullName,
          email: trimmedEmail,
          brand: brand.trim(),
          message: trimmedMessage,
          subject: `New ad enquiry from ${fullName}`,
          botcheck: false,
        }),
      });

      const result = (await response.json().catch(() => null)) as { success?: boolean } | null;
      if (!response.ok || !result?.success) {
        throw new Error("Submission failed");
      }

      setSent(true);
      setFirstName("");
      setLastName("");
      setBrand("");
      setEmail("");
      setMessage("");
      setBotcheck("");
    } catch {
      setSubmitFailed(true);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "mt-2 w-full rounded-2xl border border-border bg-background/70 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors focus:border-primary/60";

  return (
    <section id="contact" className="px-5 py-24 sm:py-32">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="bento-tile mx-auto grid max-w-6xl gap-12 rounded-3xl p-7 sm:p-12 lg:grid-cols-12 lg:gap-14"
      >
        <div className="flex flex-col justify-between gap-10 lg:col-span-5">
          <div>
            <span className="text-xs font-medium tracking-[0.22em] text-primary uppercase">
              Contact
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Get in Touch
            </h2>
            <p className="mt-4 font-display text-lg font-medium text-primary">
              I&apos;d like to hear from you!
            </p>
            <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-muted-foreground sm:text-base">
              If you have any inquiries or just want to say hi, please use the contact form!
            </p>
          </div>

          <div className="space-y-4">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="group flex items-center gap-3.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface-elevated text-primary transition-colors group-hover:border-primary/40">
                <Mail className="h-4 w-4" />
              </span>
              <span className="underline decoration-border underline-offset-4 group-hover:decoration-primary">
                {CONTACT_EMAIL}
              </span>
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface-elevated text-primary transition-colors group-hover:border-primary/40">
                <MessageCircle className="h-4 w-4" />
              </span>
              <span>Message on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          {sent ? (
            <div className="flex h-full min-h-[300px] flex-col items-center justify-center rounded-2xl border border-primary/30 bg-primary/8 p-8 text-center">
              <CheckCircle2 className="h-10 w-10 text-primary" />
              <h3 className="mt-4 text-xl font-semibold text-foreground">Message received</h3>
              <p className="mt-2 max-w-sm text-sm font-light text-muted-foreground">
                Thanks! I&apos;ll get back to you within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-6 rounded-2xl border border-border bg-surface-elevated px-5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <input
                type="text"
                name="botcheck"
                value={botcheck}
                onChange={(e) => setBotcheck(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-first-name"
                    className="block text-xs font-medium text-muted-foreground"
                  >
                    First Name <span className="text-primary">*</span>
                  </label>
                  <input
                    id="contact-first-name"
                    type="text"
                    required
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-last-name"
                    className="block text-xs font-medium text-muted-foreground"
                  >
                    Last Name
                  </label>
                  <input
                    id="contact-last-name"
                    type="text"
                    autoComplete="family-name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-brand"
                    className="block text-xs font-medium text-muted-foreground"
                  >
                    Brand
                  </label>
                  <input
                    id="contact-brand"
                    type="text"
                    autoComplete="organization"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-muted-foreground"
                  >
                    Email <span className="text-primary">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-muted-foreground"
                >
                  Message <span className="text-primary">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={`${inputClass} resize-y`}
                />
              </div>

              {validationError && (
                <p role="alert" className="text-xs font-medium text-destructive">
                  {validationError}
                </p>
              )}

              {submitFailed && (
                <div
                  role="alert"
                  className="rounded-2xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs font-medium text-destructive"
                >
                  Something went wrong. Please message me on{" "}
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:opacity-80"
                  >
                    WhatsApp
                  </a>{" "}
                  or{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="underline underline-offset-4 hover:opacity-80"
                  >
                    email
                  </a>{" "}
                  instead.
                </div>
              )}

              <div className="flex flex-wrap justify-end gap-3">
                <motion.a
                  href={getWhatsAppUrl(
                    `Hi Syed! I'm ${[firstName, lastName].filter(Boolean).join(" ") || "a brand owner"}${
                      brand.trim() ? ` from ${brand.trim()}` : ""
                    }. ${message.trim() || "I'd like to hire you to make AI UGC ads for my brand."}`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex min-w-[140px] items-center justify-center gap-2 rounded-2xl border border-primary/40 bg-primary/10 px-7 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-primary/15"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send on WhatsApp
                </motion.a>
                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={{ scale: submitting ? 1 : 1.03 }}
                  whileTap={{ scale: submitting ? 1 : 0.97 }}
                  className="lime-cta inline-flex min-w-[140px] items-center justify-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-semibold disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send"
                  )}
                </motion.button>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  );
}