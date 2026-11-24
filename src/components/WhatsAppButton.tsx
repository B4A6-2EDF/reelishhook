import { useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Copy, Check } from "lucide-react";
import { WHATSAPP_NUMBER, getWhatsAppUrl } from "@/data/portfolio";

interface WhatsAppButtonProps {
  text?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Plain click-to-chat WhatsApp link (https://wa.me/...) with a fallback:
 * if the chat does not open (page still visible after the click), a small
 * note with the copyable number appears under the button.
 */
export function WhatsAppButton({ text, className, children }: WhatsAppButtonProps) {
  const [showFallback, setShowFallback] = useState(false);
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  const handleClick = () => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (!document.hidden) setShowFallback(true);
    }, 1500);
  };

  const copyNumber = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_NUMBER);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setShowFallback(true);
    }
  };

  return (
    <div className="inline-flex flex-col items-start gap-2">
      <motion.a
        href={getWhatsAppUrl(text)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className={className}
      >
        {children}
      </motion.a>
      {showFallback && (
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          WhatsApp didn&apos;t open? Message me directly:
          <span className="font-medium text-foreground">+{WHATSAPP_NUMBER}</span>
          <button
            type="button"
            onClick={copyNumber}
            aria-label="Copy WhatsApp number"
            className="flex h-6 w-6 items-center justify-center rounded-lg border border-border bg-surface-elevated text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            {copied ? <Check className="h-3 w-3 text-primary" /> : <Copy className="h-3 w-3" />}
          </button>
        </p>
      )}
    </div>
  );
}
