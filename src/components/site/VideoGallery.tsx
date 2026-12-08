import { useState } from "react";
import { Play } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { vimeoThumbnail, type Project } from "./data";

function VideoCard({ project, onPlay }: { project: Project; onPlay: () => void }) {
  return (
    <button
      type="button"
      onClick={onPlay}
      className="group relative block w-full overflow-hidden rounded-md border border-border bg-card text-left transition-colors hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      aria-label={`Play ${project.title}`}
    >
      <img
        src={vimeoThumbnail(project.vimeoId)}
        alt={`${project.title} video thumbnail`}
        loading="lazy"
        decoding="async"
        className="aspect-[9/16] w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-background/45 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden>
        <span className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-glow sm:size-16">
          <Play className="ml-1 size-6 sm:size-7" fill="currentColor" />
        </span>
      </span>
      <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background/95 to-transparent p-3 pt-12 sm:p-4 sm:pt-14">
        <span className="mb-1 inline-block rounded-full border border-primary/60 bg-background/60 px-2 py-0.5 text-[10px] uppercase tracking-wider text-primary sm:text-[11px]">
          {project.category}
        </span>
        <span className="font-display block text-xl text-foreground sm:text-2xl">{project.title}</span>
      </span>
    </button>
  );
}

export function VideoGallery({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {projects.map((project) => (
          <VideoCard key={project.vimeoId} project={project} onPlay={() => setOpen(project)} />
        ))}
      </div>
      <Dialog open={open !== null} onOpenChange={(isOpen) => { if (!isOpen) setOpen(null); }}>
        <DialogContent className="w-auto max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-md border-border bg-letterbox p-0 sm:max-w-none">
          {open && (
            <>
              <DialogTitle className="sr-only">{open.title}</DialogTitle>
              <DialogDescription className="sr-only">{open.category} Vimeo video</DialogDescription>
              <div className="aspect-[9/16] h-[85vh] max-w-[calc(100vw-1.5rem)]">
                <iframe
                  key={open.vimeoId}
                  className="size-full"
                  src={`https://player.vimeo.com/video/${open.vimeoId}?autoplay=1&title=0&byline=0&portrait=0`}
                  title={open.title}
                  sandbox="allow-scripts allow-presentation allow-popups allow-forms"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
