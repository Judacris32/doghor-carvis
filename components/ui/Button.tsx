import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon, WhatsAppIcon, type IconName } from "./Icon";

type Variant = "gold" | "ivory" | "ebony" | "burgundy" | "outlineLight" | "outlineDark";

const styles: Record<Variant, { btn: string; badge: string }> = {
  gold: { btn: "bg-gold text-ebony hover:bg-gold-light", badge: "bg-ebony text-gold group-hover:bg-burgundy group-hover:text-ivory" },
  ivory: { btn: "bg-ivory text-ebony hover:bg-white", badge: "bg-burgundy text-ivory group-hover:bg-ebony" },
  ebony: { btn: "bg-ebony text-ivory hover:bg-burgundy", badge: "bg-gold text-ebony group-hover:bg-ivory" },
  burgundy: { btn: "bg-burgundy text-ivory hover:bg-ebony", badge: "bg-ivory text-burgundy group-hover:bg-gold group-hover:text-ebony" },
  outlineLight: {
    btn: "border border-ivory/35 text-ivory hover:border-gold hover:bg-ivory/5 backdrop-blur-sm",
    badge: "bg-ivory/10 text-ivory group-hover:bg-gold group-hover:text-ebony",
  },
  outlineDark: {
    btn: "border border-ebony/25 text-ebony hover:border-burgundy hover:bg-ebony/[0.03]",
    badge: "bg-ebony/5 text-ebony group-hover:bg-burgundy group-hover:text-ivory",
  },
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: IconName | "whatsapp";
  external?: boolean;
  className?: string;
  ariaLabel?: string;
};

/** Pill button with a round arrow badge that rotates on hover. */
export function Button({ href, children, variant = "gold", icon = "arrow", external, className, ariaLabel }: Props) {
  const s = styles[variant];
  const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href);
  const inner = (
    <>
      <span className="pl-1">{children}</span>
      <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-500 ease-lux", s.badge)}>
        {icon === "whatsapp" ? (
          <WhatsAppIcon className="h-[18px] w-[18px]" />
        ) : (
          <Icon name={icon} className="h-[18px] w-[18px] transition-transform duration-500 ease-lux group-hover:-rotate-45" />
        )}
      </span>
    </>
  );
  const cls = cn(
    "group inline-flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-[0.95rem] font-semibold tracking-[0.01em] transition-colors duration-500 ease-lux",
    s.btn,
    className,
  );
  if (isExternal) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} className={cls} aria-label={ariaLabel} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {inner}
    </Link>
  );
}
