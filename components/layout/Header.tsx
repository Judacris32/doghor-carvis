"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { nav } from "@/content/site";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";
import { ease } from "@/components/motion/ease";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const pathname = usePathname();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 160 && y > prev && !menuOpen);
  });

  useEffect(() => setMenuOpen(false), [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <motion.div aria-hidden style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-gold via-gold-light to-burgundy-soft" />
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -120 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease }}
        className="fixed inset-x-0 top-3 z-[60] px-3 sm:top-4 sm:px-6 lg:px-10"
      >
        <div
          className={cn(
            "mx-auto flex max-w-container items-center justify-between gap-4 rounded-full border py-2 pl-4 pr-2 transition-all duration-700 ease-lux sm:pl-5",
            scrolled ? "border-gold/15 bg-ebony/95 shadow-nav backdrop-blur-xl" : "border-ivory/10 bg-ebony/30 backdrop-blur-md",
          )}
        >
          <Logo />

          <nav aria-label="Main" className="hidden lg:block" onMouseLeave={() => setHovered(null)}>
            <ul className="flex items-center gap-0.5">
              {nav.map((item) => (
                <li key={item.href} className="relative">
                  <Link
                    href={item.href}
                    onMouseEnter={() => setHovered(item.href)}
                    className={cn(
                      "relative z-10 flex items-center gap-2 rounded-full px-4 py-2.5 text-[0.9rem] font-medium transition-colors duration-300",
                      isActive(item.href) ? "text-gold-light" : "text-ivory/85 hover:text-ivory",
                    )}
                  >
                    {isActive(item.href) && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" />}
                    {item.label}
                  </Link>
                  {hovered === item.href && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-ivory/10" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="group hidden items-center gap-2.5 rounded-full bg-gold py-1.5 pl-5 pr-1.5 text-[0.9rem] font-semibold text-ebony transition-colors duration-500 ease-lux hover:bg-gold-light sm:inline-flex"
            >
              Book a consultation
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ebony text-gold transition-colors duration-500 group-hover:bg-burgundy group-hover:text-ivory">
                <Icon name="arrow" className="h-4 w-4 transition-transform duration-500 ease-lux group-hover:-rotate-45" />
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-ivory/20 px-4 py-2.5 text-sm font-semibold text-ivory transition-colors hover:border-gold hover:text-gold lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              Menu
              <span aria-hidden className="flex flex-col gap-[3px]">
                <span className="block h-[1.5px] w-4 bg-current" />
                <span className="block h-[1.5px] w-4 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </motion.header>
      <AnimatePresence>{menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} isActive={isActive} />}</AnimatePresence>
    </>
  );
}
