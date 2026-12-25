"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Image from "next/image";
import { useEffect, useState, type PointerEvent } from "react";
import { SocialIcon } from "@/components/ui/BrandIcons";
import MagneticButton from "@/components/ui/MagneticButton";
import { profile } from "@/data/profile";

const EASE = [0.16, 1, 0.3, 1] as const;
const headline = [
  { text: "Hi,", accent: false },
  { text: "I'm", accent: false },
  { text: "Yadi", accent: true },
  { text: "Apriyadi", accent: true },
];

function RoleSwitcher() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((value) => (value + 1) % profile.roles.length), 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-flex h-[1.5em] items-center overflow-hidden align-bottom">
      <span className="sr-only">{profile.roles.join(", ")}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={profile.roles[index]}
          aria-hidden="true"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="block whitespace-nowrap text-foreground"
        >
          {profile.roles[index]}
        </motion.span>
      </AnimatePresence>
      <span aria-hidden="true" className="ml-1 inline-block h-[1.1em] w-[2px] animate-pulse bg-accent" />
    </span>
  );
}

export default function Hero() {
  // Cursor spotlight (fine pointers only; hidden on touch via CSS)
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  const spotX = useSpring(mouseX, { stiffness: 120, damping: 20, mass: 0.6 });
  const spotY = useSpring(mouseY, { stiffness: 120, damping: 20, mass: 0.6 });

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      onPointerMove={handlePointerMove}
      className="relative isolate flex min-h-svh items-center overflow-hidden pt-28 pb-20"
    >
      {/* Static top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-20%] left-1/2 -z-10 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]"
      />
      {/* Cursor spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ x: spotX, y: spotY }}
        className="pointer-events-none absolute top-0 left-0 -z-10 hidden size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] md:pointer-fine:block"
      />

      <div className="container grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/70 px-3.5 py-1.5 text-xs text-muted backdrop-blur"
          >
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            {profile.status} · {profile.location}
          </motion.p>

          <h1
            id="hero-title"
            className="text-[2.6rem] leading-[1.05] font-semibold tracking-tighter text-foreground sm:text-6xl lg:text-7xl"
          >
            {headline.map((word, i) => (
              <span key={word.text} className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.15 + i * 0.09 }}
                  className={`inline-block ${
                    word.accent
                      ? "bg-linear-to-b from-foreground to-foreground/55 bg-clip-text text-transparent"
                      : ""
                  }`}
                >
                  {word.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.55 }}
            className="mt-6 font-mono text-sm text-muted sm:text-lg"
          >
            <span className="text-accent">{">"}</span> <RoleSwitcher />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.65 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted sm:text-lg"
          >
            {profile.shortIntro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.75 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-[0_0_0_1px_var(--accent),0_8px_30px_-8px_var(--accent)] transition-shadow hover:shadow-[0_0_0_1px_var(--accent),0_10px_40px_-6px_var(--accent)]"
            >
              View Projects
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </MagneticButton>
            <MagneticButton
              href={profile.cvUrl}
              download={profile.cvFileName}
              className="group inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/60 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:border-foreground/40"
            >
              <Download
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              />
              Download CV
            </MagneticButton>
            <ul className="ml-1 flex items-center gap-1">
              {profile.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.icon === "mail" ? undefined : "_blank"}
                    rel={social.icon === "mail" ? undefined : "noopener noreferrer"}
                    aria-label={social.label}
                    className="inline-flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
                  >
                    <SocialIcon icon={social.icon} size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.35 }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-px rounded-[1.75rem] bg-linear-to-b from-accent/40 via-border to-transparent"
          />
          <div className="relative overflow-hidden rounded-[1.75rem] bg-surface p-2">
            <div className="flex items-center gap-1.5 px-3 pt-2 pb-3" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-border-strong" />
              <span className="size-2.5 rounded-full bg-border-strong" />
              <span className="size-2.5 rounded-full bg-border-strong" />
              <span className="ml-auto font-mono text-[11px] text-muted">~/yadi-apriyadi</span>
            </div>
            <div className="relative overflow-hidden rounded-[1.25rem] border border-border bg-surface-2">
              <div aria-hidden="true" className="bg-dot-grid absolute inset-0 [mask-image:none]" />
              <Image
                src="/assets/images/yadi.png"
                alt="Portrait of Yadi Apriyadi"
                width={720}
                height={720}
                sizes="(min-width: 1024px) 420px, 384px"
                preload
                className="relative h-auto w-full"
              />
              <div className="absolute inset-x-3 bottom-3 rounded-xl border border-border bg-background/80 px-4 py-3 font-mono text-xs backdrop-blur-md">
                <p className="text-muted">
                  <span className="text-accent">$</span> whoami
                </p>
                <p className="mt-1 text-foreground">full-stack · mobile · cloud &amp; AI</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-muted uppercase md:flex"
      >
        Scroll
        <span className="flex h-8 w-5 justify-center rounded-full border border-border-strong pt-1.5">
          <motion.span
            animate={{ y: [0, 8, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-0.5 rounded-full bg-foreground"
          />
        </span>
      </motion.a>
    </section>
  );
}
