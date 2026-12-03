import { describe, expect, it } from "vitest";
import { CUSTOM_PLAYER_SOURCES, customPlayerUrl, findPlayerVideo } from "@/lib/custom-player-sources";
import { PLAYER_SANDBOX } from "@/lib/preferences";

describe("custom player sources", () => {
  const expected = [
    ["autoembed", "https://player.autoembed.cc/embed/movie/550", "https://player.autoembed.cc/embed/tv/1399/2/5"],
    ["bingeapi", "https://bingeapi.st/embed/movie/550", "https://bingeapi.st/embed/tv/1399/2/5"],
    ["vidlink", "https://vidlink.pro/movie/550?autoplay=true&nextButton=false", "https://vidlink.pro/tv/1399/2/5?autoplay=true&nextButton=false"],
    ["embed-api", "https://watch.embed-api.stream/embed/movie/550", "https://watch.embed-api.stream/embed/tv/1399/2/5"],
    ["vidsrc-su", "https://vidsrc.su/movie/550?autoplay=true&autonextepisode=false", "https://vidsrc.su/tv/1399/2/5?autoplay=true&autonextepisode=false"],
  ];
  for (const source of CUSTOM_PLAYER_SOURCES) {
    it(`uses ${source.label} for the selected movie and episode`, () => {
      const row = expected.find(item => item[0] === source.id);
      expect(row).toBeDefined();
      expect(customPlayerUrl(source.id, "movie", "550")).toBe(row?.[1]);
      expect(customPlayerUrl(source.id, "tv", "1399", 2, 5)).toBe(row?.[2]);
    });
  }
  it("blocks popup and page redirect permissions", () => {
    const permissions = PLAYER_SANDBOX.split(" ");
    expect(permissions).not.toContain("allow-popups");
    expect(permissions).not.toContain("allow-popups-to-escape-sandbox");
    expect(permissions).not.toContain("allow-top-navigation");
    expect(permissions).not.toContain("allow-top-navigation-by-user-activation");
  });
  it("does not bind controls to advertisements", () => {
    const ad = document.createElement("div");
    ad.setAttribute("data-ad", "true");
    const video = document.createElement("video");
    Object.defineProperty(video, "duration", { value: 120 });
    ad.appendChild(video); document.body.appendChild(ad);
    expect(findPlayerVideo(window)).toBeNull();
    ad.remove();
    document.body.appendChild(video);
    expect(findPlayerVideo(window)).toBe(video);
    video.remove();
  });
});