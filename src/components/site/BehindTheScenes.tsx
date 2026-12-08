import { ExternalLink } from "lucide-react";
import banner from "@/assets/bts-banner.jpg";
import { BTS_PROJECTS, BTS_URL } from "./data";
import { VideoGallery } from "./VideoGallery";

export function BehindTheScenes() {
  return (
    <section id="bts" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-28 pt-4 sm:px-6">
      <div className="reveal">
        <p className="text-xs uppercase tracking-[0.35em] text-primary">On Set</p>
        <h2 className="font-display mt-2 text-5xl sm:text-7xl">Behind the Scenes</h2>
      </div>
      <div className="reveal mt-8 overflow-hidden rounded-md border border-border bg-card">
        <img
          src={banner}
          alt="Cinema camera on a tripod among amber studio lights on an empty film set"
          loading="lazy"
          decoding="async"
          className="aspect-[16/9] w-full object-cover sm:aspect-[21/9]"
        />
      </div>
      <div className="reveal mt-8">
        <VideoGallery projects={BTS_PROJECTS} />
      </div>
      <div className="reveal mt-10 text-center">
        <a
          href={BTS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-primary px-6 py-3 font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Watch Behind-the-Scenes <ExternalLink className="size-4" aria-hidden />
        </a>
      </div>
    </section>
  );
}
