import { describe, expect, it } from "vitest";
import { BTS_PROJECTS, PROJECTS, projectsForFilter } from "@/components/site/data";

const ids = (projects: typeof PROJECTS) => projects.map((project) => project.vimeoId);

describe("portfolio video rules", () => {
  it("shows all 10 videos in the requested order", () => {
    expect(ids(projectsForFilter("All"))).toEqual([
      "1253561628",
      "1253561627",
      "1253801195",
      "1253561625",
      "1253561638",
      "1253801200",
      "1253561613",
      "1253561629",
      "1253561626",
      "1253571592",
    ]);
  });

  it("uses consecutive order numbers to control the All layout", () => {
    expect(projectsForFilter("All").map((project) => project.order)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it("numbers titles to match the order they appear in the All layout", () => {
    expect(projectsForFilter("All").map((project) => project.title)).toEqual([
      "Project 01",
      "Project 02",
      "Project 03",
      "Project 04",
      "Project 05",
      "Project 06",
      "Project 07",
      "Project 08",
      "Project 09",
      "Project 10",
    ]);
  });

  it("shows only the three requested Reels", () => {
    expect(ids(projectsForFilter("Reels"))).toEqual(["1253561613", "1253561629", "1253561626"]);
  });

  it("shows only the requested Event", () => {
    expect(ids(projectsForFilter("Events"))).toEqual(["1253571592"]);
  });

  it("shows only the two new Short Films", () => {
    expect(ids(projectsForFilter("Short Films"))).toEqual(["1253801195", "1253801200"]);
  });

  it("uses 16:9 only for the two Short Films and 9:16 for every other video", () => {
    expect(ids(PROJECTS.filter((project) => project.aspectRatio === "16:9"))).toEqual(["1253801195", "1253801200"]);
    expect(PROJECTS.filter((project) => project.aspectRatio === "9:16")).toHaveLength(8);
  });

  it("uses the first four videos for Behind the Scenes and excludes them from the other filters", () => {
    const behindTheScenesIds = ["1253561628", "1253561627", "1253561625", "1253561638"];
    expect(ids(BTS_PROJECTS)).toEqual(behindTheScenesIds);
    for (const filter of ["Reels", "Events", "Short Films"] as const) {
      const filteredIds = ids(projectsForFilter(filter));
      expect(filteredIds.filter((id) => behindTheScenesIds.includes(id))).toEqual([]);
    }
  });
});
