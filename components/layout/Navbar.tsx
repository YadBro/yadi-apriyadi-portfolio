"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { navItems, profile } from "@/data/profile";

const sectionIds = ["home", ...navItems.map((item) => item.id)];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 24));

  // Scroll-spy: highlight the section crossing the middle of the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    for (const id of sectionIds) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  // Mobile drawer: Esc to close + body scroll lock
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-[max(1rem,env(safe-area-inset-top))]">
      <AnimatePresence>
        {open ? (
          <motion.div
            key="overlay"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-background/70 backdrop-blur-sm md:hidden"
          />
        ) : null}
      </AnimatePresence>

      <motion.nav
        aria-label="Primary navigation"
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`relative flex w-full max-w-4xl items-center justify-between gap-2 rounded-full border py-1.5 pr-1.5 pl-2 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled || open
            ? "border-border bg-background/80 shadow-lg shadow-black/5 dark:shadow-black/40"
            : "border-border/50 bg-background/30"
        }`}
      >
        <a
          href="#home"
          aria-label={`${profile.name} — back to top`}
          className="flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-sm font-semibold tracking-tight"
        >
          <span className="size-2 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" aria-hidden="true" />
          <span>yadi</span>
          <span className="-mx-1 text-accent">/</span>
          <span className="text-muted">apriyadi</span>
        </a>

        <ul className="hidden items-center md:flex">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative isolate block rounded-full px-3 py-1.5 text-sm transition-colors ${
                    isActive ? "text-foreground" : "text-muted hover:text-foreground"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-border bg-surface-2"
                    />
                  ) : null}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <a
            href={profile.cvUrl}
            download={profile.cvFileName}
            className="hidden items-center gap-1.5 rounded-full bg-foreground px-3.5 py-1.5 text-sm font-medium text-background transition-opacity hover:opacity-85 sm:inline-flex"
          >
            <Download size={14} aria-hidden="true" />
            Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex size-9 items-center justify-center rounded-full text-foreground hover:bg-surface-2 md:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
                aria-hidden="true"
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>

        <AnimatePresence>
          {open ? (
            <motion.div
              id="mobile-nav"
              key="drawer"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-0 top-[calc(100%+0.5rem)] origin-top rounded-3xl border border-border bg-background/95 p-2 shadow-2xl shadow-black/20 backdrop-blur-xl md:hidden"
            >
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } } }}
              >
                {navItems.map((item, index) => (
                  <motion.li
                    key={item.id}
                    variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0 } }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === item.id ? "true" : undefined}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base transition-colors hover:bg-surface-2 ${
                        active === item.id ? "bg-surface-2 text-foreground" : "text-muted"
                      }`}
                    >
                      {item.label}
                      <span className="font-mono text-xs text-muted">0{index + 1}</span>
                    </a>
                  </motion.li>
                ))}
                <motion.li variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0 } }}>
                  <a
                    href={profile.cvUrl}
                    download={profile.cvFileName}
                    onClick={() => setOpen(false)}
                    className="mt-1 flex items-center justify-center gap-2 rounded-2xl bg-foreground px-4 py-3 text-base font-medium text-background"
                  >
                    <Download size={16} aria-hidden="true" />
                    Download CV
                  </a>
                </motion.li>
              </motion.ul>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
