import { useState } from "react";
import { Phone, Instagram, Mail, Copy, Check, MessageCircle, X } from "lucide-react";
import { EMAIL, INSTAGRAM_URL, PHONE_DISPLAY, PHONE_HREF } from "./data";

const big = "flex w-full items-center justify-center gap-3 rounded-full px-8 py-4 text-lg font-medium transition-transform hover:scale-[1.02] sm:w-auto";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <section id="contact" className="scroll-mt-24 px-4 py-28 text-center sm:px-6">
      <p className="reveal text-xs uppercase tracking-[0.35em] text-primary">Contact</p>
      <h2 className="reveal font-display mx-auto mt-3 max-w-3xl text-5xl leading-none sm:text-8xl">Let's bring your vision to life.</h2>
      <div className="reveal mx-auto mt-12 flex max-w-3xl flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
        <a href={PHONE_HREF} className={`${big} bg-primary text-primary-foreground shadow-glow`}>
          <Phone className="size-5" aria-hidden /> Call Now
        </a>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={`${big} border border-foreground/30 text-foreground hover:border-primary`}>
          <Instagram className="size-5" aria-hidden /> DM on Instagram
        </a>
        <a href={`mailto:${EMAIL}`} className={`${big} border border-foreground/30 text-foreground hover:border-primary`}>
          <Mail className="size-5" aria-hidden /> Send an Email
        </a>
      </div>
      <div className="reveal mt-8 flex flex-col items-center gap-2 text-muted-foreground">
        <a href={PHONE_HREF} className="hover:text-primary">+91 {PHONE_DISPLAY}</a>
        <div className="flex items-center gap-2">
          <span>{EMAIL}</span>
          <button type="button" onClick={() => void copy()} className="rounded-full p-1.5 hover:text-primary" aria-label="Copy email address">
            {copied ? <Check className="size-4 text-primary" aria-hidden /> : <Copy className="size-4" aria-hidden />}
          </button>
          <span className="sr-only" aria-live="polite">{copied ? "Email copied" : ""}</span>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border px-4 py-8 pb-24 sm:px-6 sm:pb-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 text-sm text-muted-foreground">
        <p>© Cinematic Vids | Vadodara, India</p>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Cinematic Vids on Instagram" className="hover:text-primary">
          <Instagram className="size-5" aria-hidden />
        </a>
      </div>
    </footer>
  );
}

export function ContactFab() {
  const [open, setOpen] = useState(false);
  const item = "flex items-center gap-2 rounded-full bg-card px-4 py-2.5 text-sm font-medium text-foreground shadow-glow border border-border hover:border-primary";
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="flex flex-col items-end gap-2">
          <a href={PHONE_HREF} className={item}><Phone className="size-4 text-primary" aria-hidden /> Call</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={item}><Instagram className="size-4 text-primary" aria-hidden /> Instagram DM</a>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close contact options" : "Open contact options"}
        className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-glow transition-transform hover:scale-105"
      >
        {open ? <X className="size-6" aria-hidden /> : <MessageCircle className="size-6" aria-hidden />}
      </button>
    </div>
  );
}
