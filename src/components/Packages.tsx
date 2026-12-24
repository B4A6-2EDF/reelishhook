import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Layers, Sparkles, Zap } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const packages = [
  {
    name: "The First Hook",
    label: "START SMALL",
    quantity: "01",
    price: "$50",
    priceNote: "For one ready-to-post ad",
    unit: "AI UGC ad",
    description: "One product. One fresh angle. A scroll-stopping place to start.",
    features: ["1 ready-to-post video", "UGC script & opening hook", "Captions, editing & sound", "Vertical 9:16 format"],
    cta: "Start with one ad",
    icon: Zap,
    featured: false,
  },
  {
    name: "The Hook Lab",
    label: "EXPLORE MORE ANGLES",
    quantity: "03",
    price: "$150",
    priceNote: "For the complete 3-ad bundle",
    unit: "AI UGC ads",
    description: "Give your brand more ways to connect. Test the angle, not your luck.",
    features: ["3 ready-to-post videos", "A different hook for each ad", "UGC scripts & captions", "Editing, sound & 9:16 format"],
    cta: "Build my ad bundle",
    icon: Sparkles,
    featured: true,
  },
  {
    name: "The Creative Stack",
    label: "KEEP CONTENT FRESH",
    quantity: "05",
    price: "$200",
    priceNote: "For the complete 5-ad bundle",
    unit: "AI UGC ads",
    description: "A bigger creative toolkit for brands and agencies with more to say.",
    features: ["5 ready-to-post videos", "Multiple creative angles", "UGC scripts & captions", "Editing, sound & 9:16 format"],
    cta: "Stack my creatives",
    icon: Layers,
    featured: false,
  },
] as const;

export function Packages() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="packages" aria-labelledby="packages-heading" className="scroll-mt-28 px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-5 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.22em] text-primary">Packages</span>
            <h2 id="packages-heading" className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
              Small start.<br />
              <span className="text-primary">Big creative energy.</span>
            </h2>
          </div>
          <p className="max-w-md text-base font-light leading-relaxed text-muted-foreground md:justify-self-end">
            From your first hook to a full creative stack. Pick the bundle that fits your next move.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {packages.map((pack, index) => (
            <motion.article
              key={pack.name}
              aria-label={pack.name}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`relative flex flex-col overflow-hidden rounded-3xl border p-7 sm:p-8 ${
                pack.featured ? "border-primary/60 bg-primary/7" : "bento-tile"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] font-semibold tracking-[0.16em] text-primary">{pack.label}</span>
                <pack.icon aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
              </div>
              <h3 className="mt-7 text-2xl font-semibold tracking-tight">{pack.name}</h3>
              <p className="mt-3 min-h-16 text-sm font-light leading-relaxed text-muted-foreground">{pack.description}</p>

              <div className="my-7 flex items-baseline gap-3">
                <span className="font-display text-7xl font-bold tracking-tighter text-primary">{pack.quantity}</span>
                <span className="text-sm text-muted-foreground">{pack.unit}</span>
              </div>
              <div className="border-y border-border py-4">
                <p className="font-display text-3xl font-semibold">{pack.price}</p>
                <p className="mt-1 text-xs text-muted-foreground">{pack.priceNote}</p>
              </div>

              <ul className="my-7 flex flex-1 flex-col gap-3.5">
                {pack.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
              <WhatsAppButton
                text={`Hi Syed, I'm interested in ${pack.name} (${pack.quantity} ${pack.unit}) for ${pack.price}. I'd like to discuss the details for my brand.`}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                  pack.featured ? "lime-cta" : "border border-primary/30 bg-primary/5 text-primary transition-colors hover:bg-primary/10"
                }`}
              >
                {pack.cta}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </WhatsAppButton>
            </motion.article>
          ))}
        </div>

        <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-border bg-surface/60 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium">Different brief? Let’s make it yours.</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Need a custom volume or a mix of ad styles? Tell me what you have in mind.</p>
          </div>
          <WhatsAppButton className="inline-flex items-center gap-2 text-sm font-semibold text-primary" text="Hi Syed, I'd like a custom AI UGC ad package for my brand. Can we discuss my brief?">
            Talk custom <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}