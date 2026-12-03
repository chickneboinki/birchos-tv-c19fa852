import { describe, expect, it } from "vitest";
import { automaticWatchSource, watchSourceUrl } from "@/lib/watch-sources";
import { PLAYER_SANDBOX } from "@/lib/preferences";

describe("watch source selection", () => {
  it("starts older non-anime TV such as 2013 MasterChef Junior on VidLink", () => {
    expect(automaticWatchSource("tv", "2013", false)).toBe("vidlink");
    expect(watchSourceUrl("vidlink", "tv", "57755", "", 1, 1)).toBe("https://vidlink.pro/tv/57755/1/1");
  });
  it("keeps newer shows, movies, anime and unknown dates on FrameXTV", () => {
    expect(automaticWatchSource("tv", "2026", false)).toBe("framextv");
    expect(automaticWatchSource("movie", "2013", false)).toBe("framextv");
    expect(automaticWatchSource("tv", "2013", true)).toBe("framextv");
    expect(automaticWatchSource("tv", "", false)).toBe("framextv");
  });
  it("retains manual FrameXTV and exact episode links", () => {
    expect(watchSourceUrl("framextv", "tv", "57755", "https://framextv.cc/embed/tv/57755/1/1")).toBe("https://framextv.cc/embed/tv/57755/1/1");
    expect(watchSourceUrl("vidsrc", "tv", "57755", "", 2, 5)).toBe("https://vidsrc.to/embed/tv/57755/2/5");
    expect(watchSourceUrl("vidlink", "movie", "550", "")).toBe("https://vidlink.pro/movie/550");
  });
  it("does not load parked Embed.su pages", () => {
    expect(watchSourceUrl("embedsu", "tv", "57755", "safe-frame")).toBe("safe-frame");
  });
  it("blocks popup and top-level redirect permissions", () => {
    expect(PLAYER_SANDBOX.split(" ")).not.toContain("allow-popups");
    expect(PLAYER_SANDBOX.split(" ")).not.toContain("allow-top-navigation");
    expect(PLAYER_SANDBOX.split(" ")).not.toContain("allow-top-navigation-by-user-activation");
  });
});