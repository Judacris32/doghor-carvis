import { cn } from "@/lib/cn";

/** Small label with short rules either side. */
export function Label({ children, className, center = true }: { children: string; className?: string; center?: boolean }) {
  return (
    <p className={cn("label flex items-center gap-3", center && "justify-center", className)}>
      <span aria-hidden className="h-px w-7 bg-current opacity-60" />
      <span>{children}</span>
      {center && <span aria-hidden className="h-px w-7 bg-current opacity-60" />}
    </p>
  );
}
