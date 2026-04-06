"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * ElegantShape — adapted for LIGHT MODE
 *
 * Original component was dark-first (white/transparent borders on dark bg).
 * Cognera adaptation:
 *  - Background: transparent (uses global gradient aura)
 *  - Shapes: indigo/cyan/violet/rose tinted, visible on light
 *  - Borders: soft colored borders instead of white/[0.15]
 *  - Shadows: indigo-tinted instead of white-glow
 */
function ElegantShape({
  className,
  delay = 0,
  width = 400,
  height = 100,
  rotate = 0,
  gradient = "from-indigo-400/20",
  borderColor = "border-indigo-200/40",
}: {
  className?: string;
  delay?: number;
  width?: number;
  height?: number;
  rotate?: number;
  gradient?: string;
  borderColor?: string;
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -150,
        rotate: rotate - 15,
      }}
      animate={{
        opacity: 1,
        y: 0,
        rotate: rotate,
      }}
      transition={{
        duration: 2.4,
        delay,
        ease: [0.23, 0.86, 0.39, 0.96],
        opacity: { duration: 1.2 },
      }}
      className={cn("absolute", className)}
    >
      <motion.div
        animate={{
          y: [0, 15, 0],
        }}
        transition={{
          duration: 12,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        style={{ width, height }}
        className="relative"
      >
        <div
          className={cn(
            "absolute inset-0 rounded-full",
            gradient,
            // Glassmorphism effect: thicker blur, noticeable colored border
            `backdrop-blur-[8px] border-[1.5px] ${borderColor}`,
            // Glow shadow
            "shadow-[0_8px_40px_rgba(79,110,247,0.2)]",
            // Inner glossy highlight
            "after:absolute after:inset-0 after:rounded-full",
            "after:bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.8),transparent_60%)]"
          )}
        />
      </motion.div>
    </motion.div>
  );
}

export { ElegantShape };
