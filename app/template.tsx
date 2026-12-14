"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { ease } from "@/components/motion/ease";

/** Page transition: a dark curtain with a gold seam lifts away on every route change. */
export default function Template({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <>
      {!reduce && (
        <motion.div
          aria-hidden
          className="curtain pointer-events-none fixed inset-0 z-[85] bg-ebony"
          initial={{ y: "0%" }}
          animate={{ y: "-100%" }}
          transition={{ duration: 0.9, ease, delay: 0.05 }}
        >
          <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent" />
        </motion.div>
      )}
      {children}
    </>
  );
}
