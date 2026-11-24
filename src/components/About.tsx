import { motion } from "framer-motion";
import { SKILLS } from "@/data/portfolio";
import studioImg from "@/assets/haziq-studio.png";

export function About() {
  return (
    <section id="about" className="overflow-x-clip px-5 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-12 md:gap-12">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-5"
        >
          <div className="bento-tile relative overflow-hidden rounded-3xl p-3">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-surface-elevated">
              <img
                src={studioImg}
                alt="Haziq's vertical video studio rig with subtle lime lighting"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-border bg-background/80 px-4 py-2.5 backdrop-blur-md">
                <span className="font-display text-sm font-semibold text-foreground">Haziq</span>
                <span className="text-xs font-medium text-primary">AI UGC Specialist</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 42 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:col-span-7 md:items-end md:text-right"
        >
          <span className="text-xs font-medium tracking-[0.22em] text-primary uppercase">
            About
          </span>
          <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            Ads that feel real, made with AI.
          </h2>
          <p className="mt-5 max-w-xl text-base font-light leading-relaxed text-muted-foreground sm:text-lg">
            I&apos;m a freelance AI UGC ad creator who makes testimonial, unboxing,
            problem-solution, and app-demo videos that look like real customer content, helping
            brands test more hooks for less money.
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5 md:justify-end">
            {SKILLS.map((skill) => (
              <span
                key={skill}
                className="lime-chip rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}