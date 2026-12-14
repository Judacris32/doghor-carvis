"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { categories, pieces, type CategoryId } from "@/content/collection";
import { cn } from "@/lib/cn";
import { ease } from "@/components/motion/ease";
import { PieceCard } from "./PieceCard";

const filters: { id: "all" | CategoryId; name: string }[] = [{ id: "all", name: "All pieces" }, ...categories.map((c) => ({ id: c.id, name: c.name }))];

export function CollectionGrid() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const raw = params.get("category");
  const active = (filters.find((f) => f.id === raw)?.id ?? "all") as "all" | CategoryId;
  const shown = active === "all" ? pieces : pieces.filter((p) => p.category === active);

  function select(id: string) {
    const q = id === "all" ? "" : `?category=${id}`;
    router.replace(`${pathname}${q}`, { scroll: false });
  }

  return (
    <div>
      <LayoutGroup>
        <div role="tablist" aria-label="Filter the collection" className="mx-auto flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-full border border-ebony/10 bg-ivory-soft p-1.5 shadow-card">
          {filters.map((f) => {
            const count = f.id === "all" ? pieces.length : pieces.filter((p) => p.category === f.id).length;
            return (
              <button
                key={f.id}
                role="tab"
                aria-selected={active === f.id}
                onClick={() => select(f.id)}
                className={cn("relative rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-300 sm:px-5", active === f.id ? "text-ivory" : "text-ebony/70 hover:text-ebony")}
              >
                {active === f.id && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-burgundy" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative">
                  {f.name} <span className={cn("ml-1 text-xs", active === f.id ? "text-gold-light" : "text-ebony/45")}>{count}</span>
                </span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      <motion.div layout className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.7, ease, delay: Math.min(i, 6) * 0.05 } }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
            >
              <PieceCard piece={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
