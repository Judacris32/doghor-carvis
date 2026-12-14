"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Fragment } from "react";
import { parseAccent } from "@/lib/accent";
import { cn } from "@/lib/cn";
import { ease } from "./ease";

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  accentClass?: string;
  delay?: number;
  /** animate on mount instead of when scrolled into view (heroes) */
  immediate?: boolean;
};

const word = { hidden: { y: "110%" }, show: { y: "0%", transition: { duration: 1, ease } } };

function Word({ w, className, trail }: { w: string; className?: string; trail?: boolean }) {
  return (
    <span aria-hidden className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
      <motion.span className={cn("split-word inline-block", className)} variants={word}>
        {w}
        {trail ? "\u00a0" : ""}
      </motion.span>
    </span>
  );
}

/**
 * Heading whose words slide up from behind a mask.
 * Wrap accent words in *asterisks* (they stay together on one line); use | for a line break.
 */
export function SplitHeading({ text, as = "h2", className, accentClass = "accent", delay = 0, immediate }: Props) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const parts = parseAccent(text);
  const trigger = immediate ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "-40px" } };

  return (
    <Tag
      className={className}
      initial={reduce ? false : "hidden"}
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: delay } } }}
      aria-label={text.replace(/[*|]/g, (m) => (m === "|" ? " " : ""))}
    >
      {parts.map((part, pi) => {
        if (part.accent) {
          const words = part.text.trim().split(/\s+/);
          return (
            <Fragment key={pi}>
              <span className="sm:inline-block sm:whitespace-nowrap">
                {words.map((w, i) => (
                  <Word key={i} w={w} className={accentClass} trail={i < words.length - 1} />
                ))}
              </span>
              {pi < parts.length - 1 && " "}
            </Fragment>
          );
        }
        const tokens = part.text.split(/(\|)|\s+/).filter((t) => t !== undefined && t !== "");
        return (
          <Fragment key={pi}>
            {tokens.map((t, i) =>
              t === "|" ? (
                <br key={i} />
              ) : (
                <Fragment key={i}>
                  <Word w={t} />{" "}
                </Fragment>
              ),
            )}
          </Fragment>
        );
      })}
    </Tag>
  );
}
