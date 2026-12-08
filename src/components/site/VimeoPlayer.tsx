import { useEffect, useRef } from "react";

export function VimeoPlayer({ vimeoId, title }: { vimeoId: string; title: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !/^\d+$/.test(vimeoId)) return;

    // Vimeo's trusted cross-origin player needs its real origin for security
    // verification and storage. An opaque sandbox origin breaks playback.
    const frame = document.createElement("iframe");
    frame.src = `https://player.vimeo.com/video/${vimeoId}?autoplay=1&playsinline=1&title=0&byline=0&portrait=0`;
    frame.title = title;
    frame.className = "size-full border-0";
    frame.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media; web-share";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    container.append(frame);

    // Removing the player stops audio, video, and network activity on close.
    return () => frame.remove();
  }, [vimeoId, title]);

  return <div ref={containerRef} className="size-full" />;
}