import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS, getWhatsAppUrl } from "@/data/portfolio";

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0];
        if (top) {
          setActiveSection(top.target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.3, 0.6] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-primary"
        style={{ scaleX }}
      />

      <header className="fixed top-4 left-0 right-0 z-40 px-4">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-4xl items-center justify-between gap-2 md:justify-center"
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollToSection("home")}
            className="nav-tile flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold tracking-tight text-foreground transition-colors hover:border-primary/40"
          >
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span className="font-display">Syed Haziq</span>
          </motion.button>

          <div className="hidden items-center gap-2 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => scrollToSection(item.id)}
                  className={`nav-tile rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "border-primary/50 text-primary"
                      : "text-muted-foreground hover:border-primary/30 hover:text-foreground"
                  }`}
                >
                  {item.label}
                </motion.button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <motion.a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="lime-cta inline-flex items-center gap-1.5 rounded-2xl px-4 py-2.5 text-sm font-semibold"
            >
              Hire Me
              <ArrowUpRight className="h-4 w-4" />
            </motion.a>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="nav-tile flex h-10 w-10 items-center justify-center rounded-2xl text-foreground md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="nav-tile mx-auto mt-2 grid max-w-md grid-cols-2 gap-2 rounded-3xl p-3 md:hidden"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? "border-primary/50 bg-primary/10 text-primary"
                        : "border-border bg-surface/60 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}