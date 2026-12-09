import { useState } from "react";
import { FILTERS, projectsForFilter, type Filter } from "./data";
import { VideoGallery } from "./VideoGallery";

export function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const list = projectsForFilter(filter);

  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6">
      <div className="reveal flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Selected Work</p>
          <h2 className="font-display mt-2 text-5xl sm:text-7xl">The Reel</h2>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${filter === item ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary hover:text-primary"}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="reveal mt-10">
        <VideoGallery projects={list} alternating={filter === "All"} />
      </div>
    </section>
  );
}
