"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useRef, useState, type PointerEvent } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import TechTag from "@/components/ui/TechTag";
import { projectFilters, projects } from "@/data/projects";
import type { Project } from "@/types/content";
import ProjectModal from "./ProjectModal";

type Filter = (typeof projectFilters)[number];

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project, trigger: HTMLButtonElement) => void;
}) {
  const reduceMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 220, damping: 22 });
  const springY = useSpring(rotateY, { stiffness: 220, damping: 22 });

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const node = event.currentTarget;
    const rect = node.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    node.style.setProperty("--mx", `${px}px`);
    node.style.setProperty("--my", `${py}px`);
    if (reduceMotion || event.pointerType !== "mouse") return;
    rotateY.set((px / rect.width - 0.5) * 7);
    rotateX.set(-(py / rect.height - 0.5) * 7);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const visibleStack = project.stack.slice(0, 4);
  const hiddenCount = project.stack.length - visibleStack.length;

  return (
    <motion.button
      type="button"
      aria-haspopup="dialog"
      aria-label={`Open case study: ${project.title}`}
      onClick={(event) => onOpen(project, event.currentTarget)}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      style={{ rotateX: springX, rotateY: springY, transformPerspective: 1000 }}
      whileTap={{ scale: 0.985 }}
      className="spotlight group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-surface text-left transition-colors hover:border-border-strong"
    >
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden border-b border-border ${
          project.image.fit === "contain" ? project.image.background ?? "bg-surface-2" : "bg-surface-2"
        }`}
      >
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          unoptimized={project.image.unoptimized}
          className={`transition-transform duration-700 ease-out group-hover:scale-105 ${
            project.image.fit === "contain" ? "object-contain p-10" : "object-cover object-top"
          }`}
        />
        <span className="absolute top-3 left-3 rounded-full border border-white/10 bg-black/60 px-2.5 py-1 font-mono text-[10px] tracking-wider text-white/90 uppercase backdrop-blur-md">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold tracking-tight text-foreground">{project.title}</h3>
          <ArrowUpRight
            size={18}
            aria-hidden="true"
            className="shrink-0 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
          />
        </div>
        {project.client ? <p className="mt-1 font-mono text-[11px] text-muted">{project.client}</p> : null}
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">{project.summary}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {visibleStack.map((tech) => (
            <TechTag key={tech}>{tech}</TechTag>
          ))}
          {hiddenCount > 0 ? <TechTag>{`+${hiddenCount}`}</TechTag> : null}
        </div>
      </div>
    </motion.button>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const visible = filter === "All" ? projects : projects.filter((project) => project.category === filter);

  const openProject = useCallback((project: Project, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setSelected(project);
  }, []);

  const closeProject = useCallback(() => {
    setSelected(null);
    triggerRef.current?.focus();
  }, []);

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-24 md:py-32">
      <div className="container">
        <SectionHeading
          id="projects-title"
          index="03"
          label="Projects"
          title="Selected work, built for real clients."
          description="Commercial platforms first, open source next, and bootcamp work archived. Click any card for the case study."
        />

        <Reveal>
          <div
            role="group"
            aria-label="Filter projects by category"
            className="mb-10 inline-flex max-w-full flex-wrap gap-1 rounded-full border border-border bg-surface p-1"
          >
            {projectFilters.map((item) => {
              const isActive = filter === item;
              const count =
                item === "All" ? projects.length : projects.filter((project) => project.category === item).length;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setFilter(item)}
                  className={`relative isolate rounded-full px-4 py-1.5 text-sm transition-colors ${
                    isActive ? "text-accent-foreground" : "text-muted hover:text-foreground"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-accent"
                    />
                  ) : null}
                  {item}
                  <span className={`ml-1.5 font-mono text-[10px] ${isActive ? "opacity-70" : "opacity-50"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project) => (
              <motion.li
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProjectCard project={project} onOpen={openProject} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <p className="mt-12 text-center text-sm text-muted">
          More on{" "}
          <a
            href="https://www.linkedin.com/in/yadi-apriyadi/details/featured/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-accent"
          >
            LinkedIn
          </a>{" "}
          and{" "}
          <a
            href="https://github.com/yadbro"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-accent"
          >
            GitHub
          </a>
          .
        </p>
      </div>

      <AnimatePresence>
        {selected ? <ProjectModal key={selected.id} project={selected} onClose={closeProject} /> : null}
      </AnimatePresence>
    </section>
  );
}
