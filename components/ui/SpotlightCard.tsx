"use client";

import { useRef, type HTMLAttributes, type PointerEvent } from "react";

/**
 * Card with a pointer-tracking border glow. Position is written to CSS
 * variables directly (no React re-render per frame).
 */
export default function SpotlightCard({
  className = "",
  children,
  onPointerMove,
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (node) {
      const rect = node.getBoundingClientRect();
      node.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      node.style.setProperty("--my", `${event.clientY - rect.top}px`);
    }
    onPointerMove?.(event);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      className={`spotlight rounded-2xl border border-border bg-surface ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
