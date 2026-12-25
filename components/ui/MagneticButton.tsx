"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { AnchorHTMLAttributes, PointerEvent, ReactNode } from "react";

interface MagneticButtonProps
  extends Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart" | "style"
  > {
  children: ReactNode;
  strength?: number;
}

/** Anchor that is gently pulled toward the cursor (mouse pointers only). */
export default function MagneticButton({
  children,
  strength = 0.3,
  className = "",
  ...rest
}: MagneticButtonProps) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const handlePointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      style={{ x: springX, y: springY }}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      whileTap={{ scale: 0.97 }}
      className={className}
      {...rest}
    >
      {children}
    </motion.a>
  );
}
