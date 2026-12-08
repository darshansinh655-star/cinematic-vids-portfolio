import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { PHONE_HREF } from "./data";

const LINKS = ["Work", "Services", "Process", "About", "Contact", "BTS"];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled ? "border-b border-border bg-background/85 backdrop-blur-md" : "bg-transparent"}`}
    >
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6" aria-label="Main">
        <a href="#top" className="font-display shrink-0 text-2xl text-foreground">
          Cinematic <span className="text-primary">Vids</span>
        </a>
        <ul className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                {l}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={PHONE_HREF}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-primary px-3.5 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          <Phone className="size-3.5" aria-hidden /> Call
        </a>
      </nav>
      <ul className="flex items-center justify-center gap-5 overflow-x-auto pb-2 text-xs md:hidden">
        {LINKS.map((l) => (
          <li key={l}>
            <a href={`#${l.toLowerCase()}`} className="text-muted-foreground hover:text-primary">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
