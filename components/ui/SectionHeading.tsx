import Reveal from "./Reveal";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  id?: string;
}

export default function SectionHeading({ index, label, title, description, id }: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 max-w-2xl md:mb-16">
      <p className="mb-4 font-mono text-xs tracking-widest text-accent uppercase">
        {index}. {"// "}
        {label}
      </p>
      <h2 id={id} className="text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-pretty text-muted sm:text-lg">{description}</p>
      ) : null}
    </Reveal>
  );
}
