"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { useLanguage } from "@/context/LanguageContext";
import { isValidEmail } from "@/lib/validation";
import { cn } from "@/lib/utils";

type Status = { kind: "idle" } | { kind: "error"; code: "errorEmpty" | "errorInvalid" } | { kind: "success" };

export function Newsletter() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim();
    if (!value) return setStatus({ kind: "error", code: "errorEmpty" });
    if (!isValidEmail(value)) return setStatus({ kind: "error", code: "errorInvalid" });
    // Demo only: nothing is stored or transmitted.
    setStatus({ kind: "success" });
    setEmail("");
  };

  const error = status.kind === "error";

  return (
    <section aria-labelledby="newsletter-title" className="border-y border-line bg-parchment py-24 sm:py-28">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 text-gold">
            <Mail className="h-6 w-6" strokeWidth={1.2} aria-hidden="true" />
          </span>
          <p className="eyebrow mt-6 text-earth/80">{t.newsletter.eyebrow}</p>
          <h2 id="newsletter-title" className="display-section mt-3 text-forest">
            {t.newsletter.title}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[1.05rem] text-earth">{t.newsletter.text}</p>

          <form onSubmit={onSubmit} noValidate className="mx-auto mt-10 max-w-lg text-left">
            <label htmlFor="newsletter-email" className="sr-only">
              {t.newsletter.label}
            </label>
            <div
              className={cn(
                "flex flex-col gap-3 sm:flex-row sm:gap-0 sm:border sm:bg-ivory sm:p-1.5",
                error ? "sm:border-rust/60" : "sm:border-line",
              )}
            >
              <input
                id="newsletter-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status.kind !== "idle") setStatus({ kind: "idle" });
                }}
                placeholder={t.newsletter.placeholder}
                aria-invalid={error || undefined}
                aria-describedby="newsletter-status newsletter-note"
                className={cn(
                  "h-12 min-w-0 flex-1 border bg-ivory px-4 text-[1rem] text-ink placeholder:text-earth/50 focus:outline-none focus-visible:outline-2 focus-visible:outline-gold sm:border-0 sm:bg-transparent",
                  error ? "border-rust/60" : "border-line",
                )}
              />
              <Button type="submit" variant="primary" size="md" className="h-12">
                {t.newsletter.submit}
              </Button>
            </div>
            <div id="newsletter-status" aria-live="polite" className="min-h-7">
              <AnimatePresence mode="wait">
                {status.kind === "error" && (
                  <motion.p
                    key="error"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-3 text-[0.9rem] text-rust"
                  >
                    {t.newsletter[status.code]}
                  </motion.p>
                )}
                {status.kind === "success" && (
                  <motion.p
                    key="success"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-3 flex items-start gap-2 text-[0.92rem] text-forest"
                  >
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    {t.newsletter.success}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
            <p id="newsletter-note" className="mt-2 text-center text-[0.8rem] text-earth/70">
              {t.newsletter.note}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
