"use client";

import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";
import CopyButton from "@/components/ui/CopyButton";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { profile } from "@/data/profile";
import type { Stat } from "@/types/content";

function Counter({ value, suffix }: Stat) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!inView || !node || reduceMotion) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        node.textContent = `${Math.round(latest)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, suffix, reduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-24 md:py-32">
      <div className="container">
        <SectionHeading
          id="about-title"
          index="01"
          label="About"
          title="Engineering products end to end — web, mobile & cloud."
        />

        <div className="grid gap-4 md:grid-cols-6 lg:grid-cols-12">
          {/* Card 1 — Summary */}
          <Reveal className="md:col-span-6 lg:col-span-7 lg:row-span-2">
            <SpotlightCard className="flex h-full flex-col p-6 sm:p-8">
              <p className="font-mono text-xs text-muted">summary.md</p>
              <p className="mt-5 text-lg leading-relaxed text-pretty text-foreground sm:text-xl">
                Full-Stack &amp; Mobile Developer with{" "}
                <span className="text-accent">3+ years</span> of commercial experience shipping web
                apps, cross-platform mobile apps, and internal operational systems.
              </p>
              <p className="mt-4 leading-relaxed text-pretty text-muted">{profile.summary}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-8">
                {["Web", "Mobile", "Laravel", "Node.js", "AWS AI Academy 2026"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Card 2 — Stats */}
          <Reveal delay={0.08} className="md:col-span-6 lg:col-span-5">
            <SpotlightCard className="h-full p-6 sm:p-8">
              <p className="font-mono text-xs text-muted">by_the_numbers</p>
              <dl className="mt-6 grid grid-cols-3 gap-4">
                {profile.stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse">
                    <dt className="mt-1 text-xs leading-snug text-muted">{stat.label}</dt>
                    <dd className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                      <Counter {...stat} />
                    </dd>
                  </div>
                ))}
              </dl>
            </SpotlightCard>
          </Reveal>

          {/* Card 3 — Tech pulse */}
          <Reveal delay={0.16} className="md:col-span-6 lg:col-span-5">
            <SpotlightCard className="h-full p-6 sm:p-8">
              <p className="flex items-center gap-2 font-mono text-xs text-muted">
                <Sparkles size={13} className="text-accent" aria-hidden="true" />
                current_focus
              </p>
              <motion.ul
                className="mt-6 flex flex-wrap gap-2"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={{ show: { transition: { staggerChildren: 0.07 } } }}
              >
                {profile.focus.map((item) => (
                  <motion.li
                    key={item}
                    variants={{
                      hidden: { opacity: 0, scale: 0.8, y: 8 },
                      show: { opacity: 1, scale: 1, y: 0 },
                    }}
                    whileHover={{ y: -3 }}
                    className="flex cursor-default items-center gap-2 rounded-full border border-border bg-surface-2 px-3.5 py-1.5 text-sm text-foreground transition-colors hover:border-accent/60"
                  >
                    <span className="size-1.5 animate-pulse rounded-full bg-accent" aria-hidden="true" />
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </SpotlightCard>
          </Reveal>

          {/* Card 4 — Copy email */}
          <Reveal delay={0.08} className="md:col-span-6 lg:col-span-7">
            <SpotlightCard className="flex h-full flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="font-mono text-xs text-muted">get_in_touch</p>
                <p className="mt-2 text-lg font-medium text-foreground">Have a role or project in mind?</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                  <MapPin size={14} aria-hidden="true" />
                  {profile.location}
                </p>
              </div>
              <CopyButton
                value={profile.email}
                label={`Copy email address ${profile.email}`}
                toastText="Email copied to clipboard"
                className="shrink-0 rounded-full border border-border bg-surface-2 px-4 py-2.5 font-mono text-sm text-foreground transition-colors hover:border-accent/60"
              >
                {profile.email}
              </CopyButton>
            </SpotlightCard>
          </Reveal>

          {/* Card 5 — Education */}
          <Reveal delay={0.16} className="md:col-span-6 lg:col-span-5">
            <SpotlightCard className="flex h-full items-center gap-4 p-6 sm:p-8">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-2 text-accent">
                <GraduationCap size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="font-medium text-foreground">{profile.education.degree}</p>
                <p className="mt-0.5 text-sm text-muted">
                  {profile.education.school} · <span className="font-mono">{profile.education.period}</span>
                </p>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
