import { useState } from "react";
import { Play, ExternalLink } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { BTS_URL, FILTERS, PROJECTS, type Filter, type Project } from "./data";

function Player({ p }: { p: Project }) {
  const v = p.video;
  if (v.kind === "youtube")
    return <iframe className="size-full" src={`https://www.youtube.com/embed/${v.id}?autoplay=1`} title={p.title} sandbox="allow-scripts allow-presentation allow-popups" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />;
  if (v.kind === "instagram")
    return <iframe className="size-full" src={`${v.url.split("?")[0]?.replace(/\/$/, "")}/embed`} title={p.title} sandbox="allow-scripts allow-popups" allowFullScreen />;
  return <video className="size-full bg-letterbox object-contain" src={v.url} poster={p.thumbnail} controls autoPlay playsInline preload="none" />;
}

export function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<Project | null>(null);
  const list = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6">
      <div className="reveal flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Selected Work</p>
          <h2 className="font-display mt-2 text-5xl sm:text-7xl">The Reel</h2>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${filter === f ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary hover:text-primary"}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {list.map((p) => (
          <button
            key={p.title}
            type="button"
            onClick={() => setOpen(p)}
            className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-md bg-card text-left"
            aria-label={`Play ${p.title}`}
          >
            <img
              src={p.thumbnail}
              alt={p.title}
              loading="lazy"
              className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${p.orientation === "portrait" ? "aspect-[9/16]" : "aspect-video"}`}
            />
            <span className="absolute inset-0 flex items-center justify-center bg-background/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-glow">
                <Play className="ml-1 size-7" fill="currentColor" aria-hidden />
              </span>
            </span>
            <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background/95 to-transparent p-4 pt-12">
              <span className="mb-1 inline-block rounded-full border border-primary/60 px-2.5 py-0.5 text-[11px] uppercase tracking-widest text-primary">{p.category}</span>
              <span className="font-display block text-2xl text-foreground">{p.title}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="mt-10 text-center">
        <a href={BTS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-primary px-6 py-3 font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
          Watch Behind-the-Scenes <ExternalLink className="size-4" aria-hidden />
        </a>
      </div>
      <Dialog open={open !== null} onOpenChange={(o) => { if (!o) setOpen(null); }}>
        <DialogContent className="max-w-4xl border-border bg-background p-0 sm:max-w-4xl">
          {open && (
            <>
              <DialogTitle className="sr-only">{open.title}</DialogTitle>
              <DialogDescription className="sr-only">{open.category} video</DialogDescription>
              <div className={open.orientation === "portrait" ? "mx-auto aspect-[9/16] max-h-[80vh] w-full max-w-sm" : "aspect-video w-full"}>
                <Player p={open} />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
