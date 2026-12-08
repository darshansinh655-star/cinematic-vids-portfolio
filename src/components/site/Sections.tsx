import { Camera, Scissors, Palette, Clapperboard } from "lucide-react";
import aboutImage from "@/assets/about-camera-sunset.jpg";

const SERVICES = [
  { icon: Camera, title: "Cinematography & Video Shooting", text: "Thoughtful framing, natural light and steady motion for footage that feels like film." },
  { icon: Scissors, title: "Professional Editing", text: "Pacing, rhythm and sound design that keep viewers watching to the last frame." },
  { icon: Palette, title: "Cinematic Color Grading", text: "Moody, consistent looks crafted in DaVinci Resolve to set the emotion." },
  { icon: Clapperboard, title: "Complete Video Production", text: "Reels, events and short videos, handled end to end from idea to delivery." },
];
const STEPS = ["Understand Your Vision", "Plan the Shoot", "Capture Clean Footage", "Deliver Polished Edits That Match Your Vibe"];
const GEAR = ["iPhone 14 Pro", "DJI Microphone", "Digitec Lighting", "MacBook Pro", "DaVinci Resolve", "CapCut"];

function Heading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="reveal">
      <p className="text-xs uppercase tracking-[0.35em] text-primary">{kicker}</p>
      <h2 className="font-display mt-2 text-5xl sm:text-7xl">{title}</h2>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6">
      <Heading kicker="Services" title="What I Do" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map(({ icon: Icon, title, text }) => (
          <article key={title} className="reveal rounded-md border border-border bg-card p-6 transition-colors hover:border-primary/60">
            <Icon className="size-8 text-primary" aria-hidden />
            <h3 className="font-display mt-5 text-2xl leading-tight">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6">
      <Heading kicker="Process" title="How We Work" />
      <ol className="relative mt-12 grid gap-10 border-l border-primary/30 pl-8 md:grid-cols-4 md:border-l-0 md:border-t md:pl-0 md:pt-10">
        {STEPS.map((s, i) => (
          <li key={s} className="reveal relative">
            <span className="absolute -left-[41px] top-1 size-4 rounded-full border-2 border-primary bg-background md:-top-[49px] md:left-0" aria-hidden />
            <span className="font-display text-5xl text-primary">0{i + 1}</span>
            <h3 className="mt-1 text-lg font-semibold">{s}</h3>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Gear() {
  return (
    <section aria-labelledby="gear-title" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h2 id="gear-title" className="reveal text-center text-xs uppercase tracking-[0.35em] text-primary">Gear & Tools</h2>
      <ul className="reveal mt-6 flex flex-wrap justify-center gap-3">
        {GEAR.map((g) => (
          <li key={g} className="rounded-full border border-border bg-card px-5 py-2 text-sm text-foreground">{g}</li>
        ))}
      </ul>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="mx-auto grid max-w-6xl scroll-mt-24 items-center gap-10 px-4 py-24 sm:px-6 md:grid-cols-2">
      <div className="reveal relative">
        <img src={aboutImage} alt="Hand holding a camera against a golden sunset over the sea" width={626} height={417} loading="lazy" className="aspect-[3/2] w-full rounded-md object-cover" />
        <div className="absolute -bottom-4 -right-4 -z-10 size-full rounded-md border border-primary/50" aria-hidden />
      </div>
      <div>
        <Heading kicker="About" title="Behind the Lens" />
        <p className="reveal mt-6 text-lg leading-relaxed text-muted-foreground">
          Hi, I'm <span className="text-foreground">Mayur</span>, a cinematographer and video editor from Vadodara. I shoot on iPhone 14 Pro with a DJI mic and Digitec lighting, and edit in DaVinci Resolve and CapCut.
        </p>
      </div>
    </section>
  );
}
