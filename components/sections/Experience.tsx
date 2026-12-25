"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useRef, useState } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";
import TechTag from "@/components/ui/TechTag";
import { experiences } from "@/data/experience";
import type { Experience as ExperienceItem } from "@/types/content";

function TimelineItem({ item, defaultOpen }: { item: ExperienceItem; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = `experience-panel-${item.id}`;

  return (
    <li className="relative pl-10 sm:pl-14">
      {/* Node */}
      <span
        aria-hidden="true"
        className="absolute top-7 left-[11px] flex size-[11px] items-center justify-center sm:left-[19px]"
      >
        <span className="absolute size-full rounded-full bg-accent/30 blur-[3px]" />
        <span className="relative size-[9px] rounded-full border-2 border-accent bg-background" />
      </span>

      <Reveal>
        <SpotlightCard className="p-6 sm:p-7">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                {item.company}
                {item.shortName ? <span className="text-muted"> ({item.shortName})</span> : null}
              </h3>
              <p className="mt-0.5 text-sm text-accent">{item.role}</p>
            </div>
            <p className="shrink-0 font-mono text-xs text-muted sm:pt-1.5 sm:text-right">
              {item.period}
              <span className="block text-muted/70">
                {item.type} · {item.location}
              </span>
            </p>
          </div>

          <p className="mt-4 leading-relaxed text-pretty text-muted">{item.summary}</p>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls={panelId}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full font-mono text-xs text-foreground transition-colors hover:text-accent"
          >
            {open ? "Hide impact" : "Show impact"}
            <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }} aria-hidden="true">
              <ChevronDown size={14} />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {open ? (
              <motion.div
                id={panelId}
                key="panel"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <ul className="space-y-2.5 pt-4">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
            {item.stack.map((tech) => (
              <li key={tech}>
                <TechTag>{tech}</TechTag>
              </li>
            ))}
          </ul>
        </SpotlightCard>
      </Reveal>
    </li>
  );
}

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 55%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  return (
    <section id="experience" aria-labelledby="experience-title" className="py-24 md:py-32">
      <div className="container">
        <SectionHeading
          id="experience-title"
          index="02"
          label="Experience"
          title="Where I've shipped production software."
          description="Software houses, client engagements, and a logistics business — from UAT sessions in Jakarta to owning internal systems end to end."
        />

        <div ref={timelineRef} className="relative">
          {/* Track + scroll-linked fill */}
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-4 w-px bg-border sm:left-6" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute top-2 bottom-2 left-4 w-px origin-top bg-linear-to-b from-accent via-accent to-accent/20 shadow-[0_0_8px_var(--accent)] sm:left-6"
          />
          <ol className="space-y-6">
            {experiences.map((item, index) => (
              <TimelineItem key={item.id} item={item} defaultOpen={index === 0} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
