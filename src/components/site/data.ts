export const PHONE_DISPLAY = "8780461102";
export const PHONE_HREF = "tel:+918780461102";
export const EMAIL = "cinematicvids01@gmail.com";
export const INSTAGRAM_URL = "https://www.instagram.com/cinematic.vids?jplx=NnA5dnNqYWUxdThv";
export const BTS_URL = "https://drive.google.com/drive/folders/1ilVHP-MSWwFZeP4naiW4J-1mK1ngQPpL";
/** Paste a hosted .mp4 link here to play a looping video behind the hero. */
export const HERO_VIDEO_URL = "";

export type Category = "Reels" | "Events" | "Short Films" | "Behind the Scenes";

export type Project = {
  title: string;
  category: Category;
  vimeoId: string;
};

// Edit project titles and categories here. The array order is the "All" order.
export const PROJECTS: Project[] = [
  { title: "Project 01", category: "Behind the Scenes", vimeoId: "1253561628" },
  { title: "Project 02", category: "Behind the Scenes", vimeoId: "1253561627" },
  { title: "Project 03", category: "Behind the Scenes", vimeoId: "1253561625" },
  { title: "Project 04", category: "Behind the Scenes", vimeoId: "1253561638" },
  { title: "Project 05", category: "Reels", vimeoId: "1253561613" },
  { title: "Project 06", category: "Reels", vimeoId: "1253561629" },
  { title: "Project 07", category: "Reels", vimeoId: "1253561626" },
  { title: "Project 08", category: "Reels", vimeoId: "1253561637" },
  { title: "Project 09", category: "Events", vimeoId: "1253571592" },
  { title: "Project 10", category: "Short Films", vimeoId: "1253573088" },
  { title: "Project 11", category: "Short Films", vimeoId: "1253573180" },
];

export const FILTERS = ["All", "Reels", "Events", "Short Films"] as const;
export type Filter = (typeof FILTERS)[number];

export function projectsForFilter(filter: Filter): Project[] {
  return filter === "All" ? PROJECTS : PROJECTS.filter((project) => project.category === filter);
}

export const BTS_PROJECTS = PROJECTS.filter((project) => project.category === "Behind the Scenes");

export function vimeoThumbnail(vimeoId: string): string {
  return `https://vumbnail.com/${vimeoId}.jpg`;
}
