"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for non-secure contexts / older browsers
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  }
}

interface CopyButtonProps {
  value: string;
  /** Accessible label, e.g. "Copy email address" */
  label: string;
  children?: ReactNode;
  className?: string;
  toastText?: string;
  iconSize?: number;
}

/** Copies `value` to the clipboard with an icon swap and a small floating toast. */
export default function CopyButton({
  value,
  label,
  children,
  className = "",
  toastText = "Copied!",
  iconSize = 14,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeout.current) clearTimeout(timeout.current);
    };
  }, []);

  const handleCopy = async () => {
    const ok = await copyText(value);
    if (!ok) return;
    setCopied(true);
    if (timeout.current) clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={label}
      className={`group relative inline-flex items-center gap-2 ${className}`}
    >
      {children}
      <span className="relative inline-flex size-4 items-center justify-center" aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="check"
              initial={{ scale: 0.4, opacity: 0, rotate: -30 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.4, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="text-accent"
            >
              <Check size={iconSize} strokeWidth={2.5} />
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.4, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="text-muted transition-colors group-hover:text-foreground"
            >
              <Copy size={iconSize} />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <AnimatePresence>
        {copied ? (
          <motion.span
            role="status"
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 rounded-md border border-border bg-foreground px-2 py-1 font-mono text-[11px] whitespace-nowrap text-background shadow-lg"
          >
            {toastText}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </button>
  );
}
