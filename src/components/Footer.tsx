import { Instagram, Youtube, MessageCircle, Mail } from "lucide-react";
import { getWhatsAppUrl } from "@/data/portfolio";

const SOCIAL_LINKS = [
  { label: "WhatsApp", href: getWhatsAppUrl(), icon: MessageCircle },
  { label: "Instagram", href: "https://instagram.com", icon: Instagram },
  { label: "YouTube", href: "https://youtube.com", icon: Youtube },
  { label: "Email", href: "mailto:hello@haziq.studio", icon: Mail },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-primary" />
          <span className="font-display font-semibold text-foreground">Haziq</span>
          <span>© 2026 All rights reserved.</span>
        </div>

        <div className="flex items-center gap-2.5">
          {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={label}
              className="bento-tile flex h-10 w-10 items-center justify-center rounded-2xl text-muted-foreground transition-colors hover:text-primary"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}