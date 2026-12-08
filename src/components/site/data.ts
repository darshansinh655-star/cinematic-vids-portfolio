import w1 from "@/assets/w1.jpg";
import w2 from "@/assets/w2.jpg";
import w3 from "@/assets/w3.jpg";
import w4 from "@/assets/w4.jpg";
import w5 from "@/assets/w5.jpg";
import w6 from "@/assets/w6.jpg";

export const PHONE_DISPLAY = "8780461102";
export const PHONE_HREF = "tel:+918780461102";
export const EMAIL = "cinematicvids01@gmail.com";
export const INSTAGRAM_URL = "https://www.instagram.com/cinematic.vids?jplx=NnA5dnNqYWUxdThv";
export const BTS_URL =
  "https://drive.google.com/drive/folders/1k2UfvXBESh9_HjINM_-kt0SLMzzdzvrc?usp=sharing";
/** Paste a hosted .mp4 link here to play a looping video behind the hero. */
export const HERO_VIDEO_URL = "";

export type Category = "Reels" | "Ads" | "Short Films";

/**
 * How each project plays in the modal:
 * - youtube: the video ID (e.g. "dQw4w9WgXcQ")
 * - instagram: the post or reel URL
 * - file: a direct .mp4 link
 */
export type VideoSource =
  | { kind: "youtube"; id: string }
  | { kind: "instagram"; url: string }
  | { kind: "file"; url: string };

export type Project = {
  title: string;
  category: Category;
  thumbnail: string;
  orientation: "landscape" | "portrait";
  video: VideoSource;
};

const SAMPLE = "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";

// Replace these with real projects: one entry per card.
export const PROJECTS: Project[] = [
  { title: "Streets of Vadodara", category: "Reels", thumbnail: w1, orientation: "portrait", video: { kind: "file", url: SAMPLE } },
  { title: "Timeless — Watch Campaign", category: "Ads", thumbnail: w2, orientation: "landscape", video: { kind: "file", url: SAMPLE } },
  { title: "After the Rain", category: "Short Films", thumbnail: w3, orientation: "landscape", video: { kind: "file", url: SAMPLE } },
  { title: "Morning Pour", category: "Reels", thumbnail: w4, orientation: "portrait", video: { kind: "file", url: SAMPLE } },
  { title: "Ghats at Dusk", category: "Short Films", thumbnail: w5, orientation: "landscape", video: { kind: "file", url: SAMPLE } },
  { title: "Lift Off — Sneaker Ad", category: "Ads", thumbnail: w6, orientation: "portrait", video: { kind: "file", url: SAMPLE } },
];

export const FILTERS = ["All", "Reels", "Ads", "Short Films"] as const;
export type Filter = (typeof FILTERS)[number];
