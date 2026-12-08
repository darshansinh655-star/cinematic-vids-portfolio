import { useEffect, useRef } from "react";
import hero from "@/assets/hero.jpg";
import { HERO_VIDEO_URL } from "./data";

export function Hero() {
  const bg = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const on = () => {
      if (bg.current) bg.current.style.transform = `translate3d(0, ${window.scrollY * 0.35}px, 0) scale(1.08)`;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <section id="top" className="relative flex min-h-svh items-center overflow-hidden">
      <div ref={bg} className="absolute inset-0 scale-[1.08] will-change-transform">
        {HERO_VIDEO_URL ? (
          <video className="size-full object-cover" src={HERO_VIDEO_URL} poster={hero} autoPlay muted loop playsInline preload="metadata" aria-hidden />
        ) : (
          <img src={hero} alt="" className="size-full object-cover" fetchPriority="high" />
        )}
      </div>
      <div className="bg-fade absolute inset-0" aria-hidden />
      <div className="absolute inset-x-0 top-0 h-[6vh] bg-letterbox" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-[6vh] bg-letterbox" aria-hidden />
      <div className="relative mx-auto w-full max-w-6xl px-4 pt-24 sm:px-6">
        <p className="hero-in mb-4 text-xs uppercase tracking-[0.35em] text-primary">Cinematic Vids · Vadodara</p>
        <h1 className="hero-in font-display max-w-4xl text-6xl leading-[0.9] text-foreground sm:text-8xl lg:text-9xl">
          Let's Create Something <span className="text-primary">Cinematic</span> Together.
        </h1>
        <p className="hero-in mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
          Cinematographer & Video Editor based in Vadodara. From shooting to cinematic edit, complete video solutions.
        </p>
        <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#work" className="rounded-full bg-primary px-7 py-3.5 text-center font-medium text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]">
            View My Work
          </a>
          <a href="#contact" className="rounded-full border border-foreground/30 px-7 py-3.5 text-center font-medium text-foreground transition-colors hover:border-primary hover:text-primary">
            Hire Me
          </a>
        </div>
      </div>
    </section>
  );
}
