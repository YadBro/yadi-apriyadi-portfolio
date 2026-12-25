"use client";

import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Languages,
  ShieldCheck,
} from "lucide-react";
import CopyButton from "@/components/ui/CopyButton";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";
import {
  awsAcademy,
  awsCertifications,
  certificationsProfileUrl,
  otherCertifications,
  trainings,
} from "@/data/certifications";

export default function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className="py-24 md:py-32"
    >
      <div className="container">
        <SectionHeading
          id="certifications-title"
          index="05"
          label="Certifications"
          title="Continuous learning & verified credentials."
          description="Highlighting AWS AI Academy 2026 (Dicoding × AWS Scholarship) along with core engineering certifications and English training."
        />

        {/* Featured AWS AI Academy 2026 block */}
        <Reveal>
          <SpotlightCard className="mb-8 overflow-hidden p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-xl">
                <p className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent/10 px-3 py-1 font-mono text-[11px] font-medium text-accent">
                  <ShieldCheck size={13} aria-hidden="true" />
                  {awsAcademy.program}
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {awsAcademy.title}
                </h3>
                <p className="mt-2 font-mono text-xs text-muted">
                  {awsAcademy.level} · Completed {awsAcademy.completed}
                </p>
              </div>
              <ul className="flex flex-wrap gap-1.5 lg:max-w-sm lg:justify-end">
                {awsAcademy.focus.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-[11px] text-muted"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {awsCertifications.map((cert) => (
                <div
                  key={cert.credentialId ?? cert.title}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface-2/60 p-4 transition-colors hover:border-accent/50"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="flex items-center gap-1.5 font-mono text-[11px] text-accent">
                        <BadgeCheck size={13} aria-hidden="true" />
                        {cert.issuer}
                      </p>
                      <h4 className="mt-1.5 text-sm font-semibold text-foreground sm:text-base">
                        {cert.title}
                      </h4>
                    </div>
                    {cert.href ? (
                      <a
                        href={cert.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Verify ${cert.title} certificate`}
                        className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-accent hover:text-accent"
                      >
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>

                  {cert.credentialId ? (
                    <div className="flex items-center justify-between gap-2 border-t border-border pt-3">
                      <span className="font-mono text-[10px] tracking-wider text-muted uppercase">
                        Credential ID
                      </span>
                      <CopyButton
                        value={cert.credentialId}
                        label={`Copy credential ID ${cert.credentialId}`}
                        toastText="ID copied!"
                        className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground transition-colors hover:border-accent/60"
                      >
                        {cert.credentialId}
                      </CopyButton>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Other certifications + Additional training */}
        <div className="grid gap-4 lg:grid-cols-12">
          <Reveal delay={0.06} className="lg:col-span-7">
            <SpotlightCard className="h-full p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <h3 className="flex items-center gap-2 text-base font-semibold text-foreground">
                  <Award size={18} className="text-accent" aria-hidden="true" />
                  More Certifications
                </h3>
                <a
                  href={certificationsProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-muted transition-colors hover:text-accent"
                >
                  LinkedIn
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>

              <ul className="mt-5 divide-y divide-border">
                {otherCertifications.map((cert) => (
                  <li
                    key={cert.title}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <div>
                      <p className="font-medium text-foreground">{cert.title}</p>
                      <p className="font-mono text-[11px] text-muted">{cert.issuer}</p>
                    </div>
                    {cert.href ? (
                      <a
                        href={cert.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${cert.title}`}
                        className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent"
                      >
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ) : null}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5">
            <SpotlightCard className="flex h-full flex-col p-6 sm:p-8">
              <h3 className="flex items-center gap-2 text-base font-semibold text-foreground">
                <Languages size={18} className="text-accent" aria-hidden="true" />
                Additional Training
              </h3>

              <div className="mt-5 space-y-4">
                {trainings.map((training) => (
                  <div
                    key={training.title}
                    className="rounded-xl border border-border bg-surface-2/60 p-4"
                  >
                    <p className="font-mono text-[11px] text-accent">{training.period}</p>
                    <h4 className="mt-1.5 text-base font-semibold text-foreground">
                      {training.title}
                    </h4>
                    <p className="mt-0.5 text-sm text-muted">{training.provider}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {training.description}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
