import { describe, expect, it } from "vitest";
import { BTS_PROJECTS, PROJECTS, projectsForFilter } from "@/components/site/data";

const ids = (projects: typeof PROJECTS) => projects.map((project) => project.vimeoId);

describe("portfolio video rules", () => {
  it("shows all 11 videos in the requested order", () => {
    expect(ids(projectsForFilter("All"))).toEqual([
      "1253561628",
      "1253561627",
      "1253561625",
      "1253561638",
      "1253561613",
      "1253561629",
      "1253561626",
      "1253561637",
      "1253571592",
      "1253573088",
      "1253573180",
    ]);
  });

  it("shows only the four requested Reels", () => {
    expect(ids(projectsForFilter("Reels"))).toEqual(["1253561613", "1253561629", "1253561626", "1253561637"]);
  });

  it("shows only the requested Event", () => {
    expect(ids(projectsForFilter("Events"))).toEqual(["1253571592"]);
  });

  it("shows only the two requested Short Films", () => {
    expect(ids(projectsForFilter("Short Films"))).toEqual(["1253573088", "1253573180"]);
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
