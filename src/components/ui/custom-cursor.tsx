"use client";

import * as React from "react";
import { motion, useSpring, useMotionValue } from "motion/react";

export function CustomCursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { damping: 20, stiffness: 300 });
  const smoothY = useSpring(mouseY, { damping: 20, stiffness: 300 });

  const ringX = useSpring(mouseX, { damping: 15, stiffness: 150 });
  const ringY = useSpring(mouseY, { damping: 15, stiffness: 150 });

  React.useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  return (
    <>
      <motion.div
        className="cursor-dot"
        style={{ x: smoothX, y: smoothY }}
      />
      <motion.div
        className="cursor-ring"
        style={{ x: ringX, y: ringY }}
      />
    </>
  );
}
