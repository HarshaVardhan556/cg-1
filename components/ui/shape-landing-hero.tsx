"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * ElegantShape — optimized for DARK MODE (Oceanic Midnight)
 *
 *  - Background: transparent (uses global gradient aura)
 *  - Shapes: lime/emerald/cyan tinted, glowing on dark
 *  - Borders: soft lime borders instead of indigo
 *  - Shadows: lime-tinted glow
 */
function ElegantShape({
  className,
  delay = 0,
  width = 400,
  height = 100,
  rotate = 0,
    gradient = "from-[#2563EB]/8",
    borderColor = "border-[#2563EB]/15",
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
              "shadow-[0_8px_40px_rgba(37,99,235,0.05)]",
              // Inner glossy highlight
              "after:absolute after:inset-0 after:rounded-full",
              "after:bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.15),transparent_60%)]"
            )}
          />
        </motion.div>
      </motion.div>
    );
}

export { ElegantShape };
