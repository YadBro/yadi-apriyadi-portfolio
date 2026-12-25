"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck, LoaderCircle, Mail, MapPin, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import CopyButton from "@/components/ui/CopyButton";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { profile } from "@/data/profile";

type Status = "idle" | "submitting" | "success";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      name.trim() === "" ||
      email.trim() === "" ||
      subject.trim() === "" ||
      message.trim() === ""
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setStatus("submitting");

    const encodedSubject = encodeURIComponent(subject.trim());
    const encodedBody = encodeURIComponent(
      `Hello Yadi,\n\nMy name is ${name.trim()} (${email.trim()}).\n\n${message.trim()}`
    );

    setTimeout(() => {
      window.location.href = `mailto:${profile.email}?subject=${encodedSubject}&body=${encodedBody}`;
      setStatus("success");
    }, 350);
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setError("");
    setStatus("idle");
  };

  const fieldClasses =
    "mt-2 w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-sm text-foreground transition-[border-color,box-shadow] outline-none focus:border-accent focus:ring-2 focus:ring-accent/25";

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 md:py-32">
      <div className="container">
        <SectionHeading
          id="contact-title"
          index="06"
          label="Contact"
          title="Let's build something reliable."
          description="Open to full-time roles, freelance web/mobile engagements, and technical collaborations."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left info column */}
          <Reveal className="lg:col-span-5">
            <SpotlightCard className="flex h-full flex-col justify-between gap-8 p-6 sm:p-8">
              <div>
                <p className="font-mono text-xs text-muted">direct_contact</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
                  Reach out directly
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Send a message through the form to open your mail client with everything
                  pre-filled, or copy my email below.
                </p>

                <div className="mt-6 space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface-2/60 px-4 py-3">
                    <span className="flex items-center gap-2.5 font-mono text-xs text-foreground sm:text-sm">
                      <Mail size={15} className="shrink-0 text-accent" aria-hidden="true" />
                      {profile.email}
                    </span>
                    <CopyButton
                      value={profile.email}
                      label={`Copy email address ${profile.email}`}
                      toastText="Copied!"
                    />
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-border bg-surface-2/60 px-4 py-3 text-muted">
                    <MapPin size={15} className="shrink-0 text-accent" aria-hidden="true" />
                    {profile.location}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-accent/25 bg-accent/5 p-4 text-xs leading-relaxed text-muted">
                <p className="font-mono text-accent">availability.status</p>
                <p className="mt-1 text-foreground">
                  {profile.status} — web, mobile, and full-stack software engineering roles.
                </p>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Right form column */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <SpotlightCard className="p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="flex min-h-[340px] flex-col items-center justify-center py-8 text-center"
                  >
                    <motion.span
                      initial={{ scale: 0.5, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 260, damping: 18 }}
                      className="inline-flex size-14 items-center justify-center rounded-full bg-accent/15 text-accent"
                    >
                      <CircleCheck size={28} aria-hidden="true" />
                    </motion.span>
                    <h3 className="mt-5 text-xl font-semibold text-foreground">
                      Draft ready in your mail app
                    </h3>
                    <p className="mt-2 max-w-sm text-sm text-muted">
                      Your message to <span className="font-mono text-foreground">{profile.email}</span>{" "}
                      has been prepared. If your mail client didn&apos;t open, you can email me
                      directly.
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-6 rounded-full border border-border bg-surface-2 px-5 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="font-mono text-xs text-muted">
                          Name <span className="text-accent">*</span>
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Your name"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (error) setError("");
                          }}
                          aria-required="true"
                          aria-invalid={Boolean(error && name.trim() === "")}
                          className={fieldClasses}
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="font-mono text-xs text-muted">
                          Email <span className="text-accent">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (error) setError("");
                          }}
                          aria-required="true"
                          aria-invalid={Boolean(error && email.trim() === "")}
                          className={fieldClasses}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="font-mono text-xs text-muted">
                        Subject <span className="text-accent">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        placeholder="Role opportunity, freelance project, etc."
                        value={subject}
                        onChange={(e) => {
                          setSubject(e.target.value);
                          if (error) setError("");
                        }}
                        aria-required="true"
                        aria-invalid={Boolean(error && subject.trim() === "")}
                        className={fieldClasses}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="font-mono text-xs text-muted">
                        Message <span className="text-accent">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        placeholder="Tell me a little about what you're building..."
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (error) setError("");
                        }}
                        aria-required="true"
                        aria-invalid={Boolean(error && message.trim() === "")}
                        className={`${fieldClasses} resize-none`}
                      />
                    </div>

                    <AnimatePresence>
                      {error ? (
                        <motion.p
                          role="alert"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-400"
                        >
                          {error}
                        </motion.p>
                      ) : null}
                    </AnimatePresence>

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-[0_0_0_1px_var(--accent),0_8px_30px_-8px_var(--accent)] transition-opacity hover:opacity-90 disabled:opacity-60"
                    >
                      {status === "submitting" ? (
                        <>
                          <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
                          Preparing draft...
                        </>
                      ) : (
                        <>
                          <Send size={16} aria-hidden="true" />
                          Send Message
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
