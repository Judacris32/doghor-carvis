"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ease } from "./ease";

/**
 * Clip-path wipe plus a settle from zoom. The clip-path lives on an inner layer:
 * a fully clipped element never registers as "in view".
 */
export function ImageReveal({ children, className, delay = 0, from = "bottom" }: { children: ReactNode; className?: string; delay?: number; from?: "bottom" | "left" }) {
  const reduce = useReducedMotion();
  const hidden = from === "left" ? "inset(0 100% 0 0)" : "inset(100% 0 0 0)";
  return (
    <motion.div
      className={cn("relative overflow-hidden", className)}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
    >
      <motion.div
        className="reveal-clip absolute inset-0"
        variants={{
          hidden: { clipPath: hidden },
          show: { clipPath: "inset(0 0 0 0)", transition: { duration: 1.25, ease, delay } },
        }}
      >
        <motion.div
          className="reveal-zoom absolute inset-0"
          variants={{ hidden: { scale: 1.18 }, show: { scale: 1, transition: { duration: 1.6, ease, delay } } }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
