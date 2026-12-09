export const PHONE_DISPLAY = "8780461102";
export const PHONE_HREF = "tel:+918780461102";
export const EMAIL = "cinematicvids01@gmail.com";
export const INSTAGRAM_URL = "https://www.instagram.com/cinematic.vids?jplx=NnA5dnNqYWUxdThv";
/** Paste a hosted .mp4 link here to play a looping video behind the hero. */
export const HERO_VIDEO_URL = "";

export type Category = "Reels" | "Events" | "Short Films" | "Behind the Scenes";

export type Project = {
  title: string;
  category: Category;
  vimeoId: string;
  aspectRatio: "16:9" | "9:16";
  order: number;
};

// Edit project titles and categories here. The order field controls the "All" layout.
export const PROJECTS: Project[] = [
  { title: "Project 01", category: "Behind the Scenes", vimeoId: "1253561628", aspectRatio: "9:16", order: 1 },
  { title: "Project 02", category: "Behind the Scenes", vimeoId: "1253561627", aspectRatio: "9:16", order: 2 },
  { title: "Project 03", category: "Behind the Scenes", vimeoId: "1253561625", aspectRatio: "9:16", order: 4 },
  { title: "Project 04", category: "Behind the Scenes", vimeoId: "1253561638", aspectRatio: "9:16", order: 5 },
  { title: "Project 05", category: "Reels", vimeoId: "1253561613", aspectRatio: "9:16", order: 7 },
  { title: "Project 06", category: "Reels", vimeoId: "1253561629", aspectRatio: "9:16", order: 8 },
  { title: "Project 07", category: "Reels", vimeoId: "1253561626", aspectRatio: "9:16", order: 9 },
  { title: "Project 08", category: "Reels", vimeoId: "1253561637", aspectRatio: "9:16", order: 10 },
  { title: "Project 09", category: "Events", vimeoId: "1253571592", aspectRatio: "9:16", order: 11 },
  { title: "Project 10", category: "Short Films", vimeoId: "1253801195", aspectRatio: "16:9", order: 3 },
  { title: "Project 11", category: "Short Films", vimeoId: "1253801200", aspectRatio: "16:9", order: 6 },
];

export const FILTERS = ["All", "Reels", "Events", "Short Films"] as const;
export type Filter = (typeof FILTERS)[number];

export function projectsForFilter(filter: Filter): Project[] {
  return filter === "All"
    ? PROJECTS.toSorted((a, b) => a.order - b.order)
    : PROJECTS.filter((project) => project.category === filter);
}

export const BTS_PROJECTS = PROJECTS.filter((project) => project.category === "Behind the Scenes");

export function vimeoThumbnail(vimeoId: string): string {
  return `https://vumbnail.com/${vimeoId}.jpg`;
}
