import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, ArrowUpRight, Film } from "lucide-react";
import {
  AD_TYPE_FILTERS,
  WORK_ITEMS,
  getWhatsAppUrl,
  type AdType,
  type WorkItem,
} from "@/data/portfolio";

export function Work() {
  const [activeFilter, setActiveFilter] = useState<"All" | AdType>("All");
  const [selectedItem, setSelectedItem] = useState<WorkItem | null>(null);

  const filteredItems =
    activeFilter === "All"
      ? WORK_ITEMS
      : WORK_ITEMS.filter((item) => item.adType === activeFilter);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedItem]);

  return (
    <section id="work" className="px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-medium tracking-[0.22em] text-primary uppercase">
              Work
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Selected 9:16 Ad Formats
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter work by ad type"
            className="flex flex-wrap gap-2"
          >
            {AD_TYPE_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-surface text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.button
                key={item.id}
                layout
                type="button"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35 }}
                onClick={() => setSelectedItem(item)}
                aria-label={`Open ${item.brand} ${item.adType} preview`}
                className="bento-tile group relative flex aspect-[9/16] flex-col justify-between overflow-hidden rounded-3xl p-5 text-left"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,oklch(0.915_0.235_126.5/10%),transparent_60%)] transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-2xl border border-dashed border-border/80 transition-colors duration-300 group-hover:border-primary/35"
                />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="lime-chip rounded-full px-3 py-1 text-[11px] font-medium">
                    {item.adType}
                  </span>
                  <span className="rounded-full border border-border bg-background/80 px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                    {item.duration}
                  </span>
                </div>

                <div className="relative z-10 flex flex-col items-center justify-center gap-3">
                  <motion.div
                    whileHover={{ scale: 1.12 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full border border-primary/40 bg-primary/12 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground"
                  >
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </motion.div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <Film className="h-3.5 w-3.5 text-primary/80" />
                    9:16 reel slot ready
                  </span>
                </div>

                <div className="relative z-10">
                  <h3 className="text-xl font-bold tracking-tight text-foreground">
                    {item.brand}
                  </h3>
                  <p className="mt-1 text-sm font-light text-muted-foreground">{item.subtitle}</p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="work-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 p-4 backdrop-blur-xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="bento-tile relative w-full max-w-md overflow-hidden rounded-3xl p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="lime-chip rounded-full px-3 py-1 text-xs font-medium">
                    {selectedItem.adType} · {selectedItem.duration}
                  </span>
                  <h3
                    id="work-modal-title"
                    className="mt-3 text-2xl font-bold tracking-tight text-foreground"
                  >
                    {selectedItem.brand}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{selectedItem.subtitle}</p>
                </div>
                <button
                  type="button"
                  aria-label="Close preview"
                  onClick={() => setSelectedItem(null)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface-elevated text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 flex aspect-[9/12] flex-col items-center justify-center rounded-2xl border border-dashed border-primary/30 bg-background/60 p-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-primary/35 bg-primary/12 text-primary">
                  <Film className="h-6 w-6" />
                </div>
                <p className="mt-4 font-display text-base font-semibold text-foreground">
                  Ready for your real 9:16 video
                </p>
                <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted-foreground">
                  {selectedItem.hookNote}
                </p>
              </div>

              <a
                href={getWhatsAppUrl(
                  `Hi Haziq! I'd like a ${selectedItem.adType} ad similar to ${selectedItem.brand}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="lime-cta mt-5 flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold"
              >
                Order a similar ad on WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}