"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

export function CopyEmail({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      const t = document.createElement("textarea");
      t.value = site.email;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }
  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-500 ease-lux",
        tone === "dark" ? "border border-ivory/25 text-ivory hover:border-gold hover:text-gold" : "border border-ebony/20 text-ebony hover:border-burgundy hover:text-burgundy",
        className,
      )}
      aria-live="polite"
    >
      <Icon name={copied ? "check" : "copy"} className="h-4 w-4" />
      {copied ? "Email copied" : "Copy email"}
    </button>
  );
}
