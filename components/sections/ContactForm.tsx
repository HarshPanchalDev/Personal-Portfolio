"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { contactSchema, type ContactInput } from "@/lib/validations";
import { PROFILE } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

type Status = { type: "idle" } | { type: "success" } | { type: "error"; message: string; fallback?: boolean };

const fieldBase =
  "w-full rounded-xl border bg-surface/60 px-4 py-3 text-[0.95rem] text-foreground placeholder:text-subtle transition-[border-color,box-shadow] outline-none focus:border-accent/60 focus:shadow-[0_0_0_4px_var(--accent-soft)]";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 text-xs text-red-500 dark:text-red-400"
          >
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const startedAt = useRef<number>(0);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "", company: "" },
    mode: "onTouched",
  });

  const markStart = () => {
    if (!startedAt.current) startedAt.current = Date.now();
  };

  const onSubmit = async (values: ContactInput) => {
    if (isSubmitting) return;
    setStatus({ type: "idle" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, elapsedMs: startedAt.current ? Date.now() - startedAt.current : 0 }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; code?: string };
      if (res.ok && data.ok) {
        setStatus({ type: "success" });
        reset();
        startedAt.current = 0;
      } else {
        setStatus({
          type: "error",
          message: data.error ?? "Your message couldn't be sent.",
          fallback: data.code === "not_configured" || res.status >= 500,
        });
      }
    } catch {
      setStatus({ type: "error", message: "Network error: please check your connection.", fallback: true });
    }
  };

  const aria = (name: keyof ContactInput) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form
      onSubmit={(e) => void handleSubmit(onSubmit)(e)}
      onFocus={markStart}
      noValidate
      className="relative rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8"
      aria-label="Contact form"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name?.message}>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            className={cn(fieldBase, errors.name ? "border-red-500/60" : "border-border")}
            {...aria("name")}
            {...register("name")}
          />
        </Field>
        <Field id="email" label="Email address" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={cn(fieldBase, errors.email ? "border-red-500/60" : "border-border")}
            {...aria("email")}
            {...register("email")}
          />
        </Field>
      </div>

      <div className="mt-5">
        <Field id="subject" label="Subject" error={errors.subject?.message}>
          <input
            id="subject"
            type="text"
            placeholder="What would you like to discuss?"
            className={cn(fieldBase, errors.subject ? "border-red-500/60" : "border-border")}
            {...aria("subject")}
            {...register("subject")}
          />
        </Field>
      </div>

      <div className="mt-5">
        <Field id="message" label="Message" error={errors.message?.message}>
          <textarea
            id="message"
            rows={6}
            placeholder="Tell me about the role or project…"
            className={cn(fieldBase, "resize-y", errors.message ? "border-red-500/60" : "border-border")}
            {...aria("message")}
            {...register("message")}
          />
        </Field>
      </div>

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-subtle">All fields are required.</p>
        <Button type="submit" size="lg" disabled={isSubmitting} aria-disabled={isSubmitting} className="sm:min-w-44">
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin" aria-hidden />
              Sending…
            </>
          ) : (
            <>
              Send message
              <Send aria-hidden />
            </>
          )}
        </Button>
      </div>

      <div aria-live="polite" className="empty:hidden">
        <AnimatePresence mode="wait">
          {status.type === "success" ? (
            <motion.p
              key="ok"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-5 flex items-start gap-2 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-700 dark:text-green-300"
            >
              <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden />
              Thanks! Your message has been sent. I&apos;ll get back to you soon.
            </motion.p>
          ) : status.type === "error" ? (
            <motion.p
              key="err"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-5 flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300"
            >
              <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
              <span>
                {status.message}
                {status.fallback ? (
                  <>
                    {" "}
                    You can also email me directly at{" "}
                    <a href={`mailto:${PROFILE.email}`} className="font-medium underline underline-offset-2">
                      {PROFILE.email}
                    </a>
                    .
                  </>
                ) : null}
              </span>
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
    </form>
  );
}
