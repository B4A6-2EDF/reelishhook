import { motion } from "framer-motion";
import {
  MessageSquareQuote,
  PackageOpen,
  Sparkles,
  Smartphone,
  Layers,
  Captions,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/portfolio";

function ServiceIcon({ name }: { name: ServiceItem["icon"] }) {
  const iconClass = "h-5 w-5 text-primary";
  switch (name) {
    case "message":
      return <MessageSquareQuote className={iconClass} />;
    case "package":
      return <PackageOpen className={iconClass} />;
    case "sparkles":
      return <Sparkles className={iconClass} />;
    case "smartphone":
      return <Smartphone className={iconClass} />;
    case "layers":
      return <Layers className={iconClass} />;
    case "captions":
      return <Captions className={iconClass} />;
  }
}

export function Services() {
  return (
    <section id="services" className="px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="text-xs font-medium tracking-[0.22em] text-primary uppercase">
            Services
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            Built for paid social performance.
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              whileHover={{ y: -6 }}
              className="bento-tile group flex flex-col justify-between rounded-3xl p-7"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 transition-colors group-hover:border-primary/50 group-hover:bg-primary/15">
                <ServiceIcon name={service.icon} />
              </div>
              <div className="mt-8">
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm font-light leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}