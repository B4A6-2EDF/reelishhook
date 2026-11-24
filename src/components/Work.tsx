import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, ArrowUpRight } from "lucide-react";
import { AD_TYPE_FILTERS, WORK_ITEMS, type AdType, type WorkItem } from "@/data/portfolio";
import { WhatsAppButton } from "@/components/WhatsAppButton";

function WorkCard({ item, onOpen }: { item: WorkItem; onOpen: (item: WorkItem) => void }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handlePointerEnter = () => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {});
  };

  const handlePointerLeave = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  };

  return (
    <motion.button
      layout
      type="button"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.35 }}
      onClick={() => onOpen(item)}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      aria-label={`Play ${item.brand} ${item.adType} video`}
      className="bento-tile group relative flex aspect-[9/16] flex-col justify-between overflow-hidden rounded-3xl p-5 text-left"
    >
      <video
        ref={videoRef}
        src={`${item.videoUrl}#t=0.1`}
        muted
        loop
        playsInline
        preload="metadata"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-background/45"
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="lime-chip rounded-full bg-background/75 px-3 py-1 text-[11px] font-medium backdrop-blur-md">
          {item.adType}
        </span>
        <span className="rounded-full border border-border bg-background/75 px-2.5 py-1 text-[11px] font-medium text-foreground backdrop-blur-md">
          {item.duration}
        </span>
      </div>

      <div className="relative z-10 flex items-center justify-center">
        <motion.div
          whileHover={{ scale: 1.12 }}
          className="flex h-16 w-16 items-center justify-center rounded-full border border-primary/50 bg-background/65 text-primary backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground"
        >
          <Play className="ml-0.5 h-6 w-6 fill-current" />
        </motion.div>
      </div>

      <div className="relative z-10">
        <h3 className="text-xl font-bold tracking-tight text-foreground">{item.brand}</h3>
        <p className="mt-1 text-sm font-light text-muted-foreground">{item.subtitle}</p>
      </div>
    </motion.button>
  );
}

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
              <WorkCard key={item.id} item={item} onOpen={setSelectedItem} />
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

              <div className="mt-5 overflow-hidden rounded-2xl border border-border bg-background">
                <video
                  key={selectedItem.id}
                  src={selectedItem.videoUrl}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[62vh] w-full aspect-[9/16] object-cover"
                />
              </div>

              <div className="mt-5 flex w-full flex-col items-center">
                <WhatsAppButton
                  text={`Hi Syed! I'd like a ${selectedItem.adType} ad similar to ${selectedItem.brand}.`}
                  className="lime-cta flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold"
                >
                  Order a similar ad on WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </WhatsAppButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}