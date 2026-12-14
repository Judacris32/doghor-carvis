"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect } from "react";
import { nav, site, whatsappLink } from "@/content/site";
import { cn } from "@/lib/cn";
import { Icon, WhatsAppIcon } from "@/components/ui/Icon";
import { ease } from "@/components/motion/ease";
import { Logo } from "./Logo";

export function MobileMenu({ onClose, isActive }: { onClose: () => void; isActive: (href: string) => boolean }) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const links = [{ href: "/", label: "Home" }, ...nav, { href: "/contact", label: "Contact" }];

  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-[75] flex flex-col overflow-y-auto bg-ebony text-ivory"
      initial={{ clipPath: "circle(0% at calc(100% - 3.5rem) 2.5rem)" }}
      animate={{ clipPath: "circle(150% at calc(100% - 3.5rem) 2.5rem)" }}
      exit={{ clipPath: "circle(0% at calc(100% - 3.5rem) 2.5rem)" }}
      transition={{ duration: 0.75, ease }}
    >
      <div aria-hidden className="pointer-events-none absolute -right-1/4 top-0 h-[60%] w-[90%] rounded-full bg-burgundy/40 blur-3xl" />
      <div className="relative flex items-center justify-between px-5 pt-5 sm:px-8">
        <Logo onClick={onClose} />
        <button type="button" onClick={onClose} className="inline-flex items-center gap-2 rounded-full border border-ivory/20 px-4 py-2.5 text-sm font-semibold hover:border-gold hover:text-gold">
          Close <Icon name="close" className="h-4 w-4" />
        </button>
      </div>
      <nav aria-label="Mobile" className="relative flex-1 px-5 pt-12 sm:px-8">
        <ul className="space-y-1">
          {links.map((l, i) => (
            <motion.li key={l.href} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.2 + i * 0.06 }}>
              <Link href={l.href} onClick={onClose} className={cn("flex items-baseline gap-3 py-1.5 font-display text-[2.5rem] leading-tight sm:text-5xl", isActive(l.href) && l.href !== "/" ? "italic text-gold-light" : "text-ivory")}>
                {l.label}
              </Link>
            </motion.li>
          ))}
        </ul>
      </nav>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="relative space-y-4 border-t border-ivory/10 px-5 py-8 sm:px-8">
        <a href={`mailto:${site.email}`} className="block font-display text-2xl text-gold-light">
          {site.email}
        </a>
        <div className="flex flex-wrap gap-3">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-ebony">
            <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
          </a>
          <a href={site.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-ivory/20 px-5 py-3 text-sm font-semibold">
            <Icon name="phone" className="h-4 w-4" /> {site.phoneDisplay}
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
