"use client";

import {
  BrainCircuit,
  Database,
  Monitor,
  Server,
  Smartphone,
  Wrench,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { marqueeRows, skillCategories } from "@/data/skills";
import type { SkillCategory } from "@/types/content";

function CategoryIcon({ icon }: { icon: SkillCategory["icon"] }) {
  const props = { size: 18, "aria-hidden": true as const };
  switch (icon) {
    case "frontend":
      return <Monitor {...props} />;
    case "mobile":
      return <Smartphone {...props} />;
    case "backend":
      return <Server {...props} />;
    case "cloud":
      return <BrainCircuit {...props} />;
    case "database":
      return <Database {...props} />;
    case "tools":
      return <Wrench {...props} />;
  }
}

function MarqueeRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee overflow-hidden py-1.5" aria-hidden="true">
      <div
        className={`marquee-track flex w-max gap-3 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs whitespace-nowrap text-muted transition-colors hover:border-accent/60 hover:text-foreground"
          >
            <span className="size-1.5 rounded-full bg-accent/60" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-24 md:py-32">
      <div className="container">
        <SectionHeading
          id="skills-title"
          index="04"
          label="Skills"
          title="Tools I build and ship with."
          description="Core web and mobile frameworks backed by backend engineering, databases, and newly added AI/ML & AWS cloud foundations."
        />

        {/* Dual-row infinite marquee (pauses on hover, disabled for reduced-motion) */}
        <Reveal className="mb-12 space-y-3">
          <MarqueeRow items={marqueeRows[0]} />
          <MarqueeRow items={marqueeRows[1]} reverse />
        </Reveal>

        {/* Categorized interactive grid */}
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <Reveal key={category.id} delay={index * 0.05} className="h-full">
              <li className="h-full">
                <SpotlightCard className="flex h-full flex-col p-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-2 text-accent">
                      <CategoryIcon icon={category.icon} />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold tracking-tight text-foreground">
                        {category.title}
                      </h3>
                      <p className="text-xs text-muted">{category.description}</p>
                    </div>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <li key={skill.name}>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] leading-4 transition-colors ${
                            skill.level === "Core"
                              ? "border-accent/35 bg-accent/10 text-foreground"
                              : "border-border bg-surface-2 text-muted hover:border-border-strong hover:text-foreground"
                          }`}
                        >
                          {skill.level === "Core" ? (
                            <span className="size-1 rounded-full bg-accent" aria-hidden="true" />
                          ) : null}
                          {skill.name}
                          {skill.level === "Foundational" ? (
                            <span className="text-[10px] text-muted/70">· base</span>
                          ) : null}
                        </span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
