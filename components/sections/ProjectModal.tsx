"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import TechTag from "@/components/ui/TechTag";
import type { Project } from "@/types/content";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

/** Accessible case-study dialog: focus trap, Esc to close, scroll lock, portal to <body>. */
export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = `project-modal-title-${project.id}`;

  useEffect(() => {
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6">
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ opacity: 0, y: 48, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 32, scale: 0.98 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-3xl border border-border bg-surface shadow-2xl shadow-black/40 sm:rounded-3xl"
      >
        <div
          className={`relative aspect-[21/9] overflow-hidden border-b border-border ${
            project.image.fit === "contain" ? project.image.background ?? "bg-surface-2" : "bg-surface-2"
          }`}
        >
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 672px) 672px, 100vw"
            unoptimized={project.image.unoptimized}
            className={project.image.fit === "contain" ? "object-contain p-10" : "object-cover object-top"}
          />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="absolute top-3 right-3 inline-flex size-9 items-center justify-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:p-8">
          <p className="font-mono text-xs text-accent">
            {project.category}
            {project.client ? <span className="text-muted"> · {project.client}</span> : null}
          </p>
          <h3 id={titleId} className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-3 leading-relaxed text-pretty text-muted">{project.summary}</p>

          <dl className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="font-mono text-[11px] tracking-widest text-muted uppercase">{"// "}Problem</dt>
              <dd className="mt-2 text-sm leading-relaxed text-foreground">{project.problem}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-widest text-muted uppercase">{"// "}Role</dt>
              <dd className="mt-2 text-sm leading-relaxed text-foreground">{project.role}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-mono text-[11px] tracking-widest text-muted uppercase">{"// "}Outcomes</dt>
              <dd className="mt-2">
                <ul className="space-y-2">
                  {project.outcomes.map((outcome) => (
                    <li key={outcome} className="flex gap-3 text-sm leading-relaxed text-foreground">
                      <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                      {outcome}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-mono text-[11px] tracking-widest text-muted uppercase">{"// "}Stack</dt>
              <dd className="mt-3">
                <ul className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <li key={tech}>
                      <TechTag>{tech}</TechTag>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>

          <ul className="mt-8 flex flex-wrap gap-2 border-t border-border pt-6">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2 px-4 py-2 text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  {link.label}
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>,
    document.body
  );
}
