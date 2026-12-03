export const WATCH_SOURCES = [
  { id: "framextv", label: "FrameXTV", available: true },
  { id: "vidlink", label: "VidLink", available: true },
  { id: "vidsrc", label: "VidSrc", available: true },
  { id: "embedsu", label: "Embed.su", available: false },
] as const;
export type WatchSource = typeof WATCH_SOURCES[number]["id"];
export type SourceChoice = "auto" | WatchSource;

// Age is a starting preference, not evidence of availability or stream quality.
export function automaticWatchSource(type: "movie" | "tv", year: string, anime: boolean): WatchSource {
  const releaseYear = Number(year);
  return type === "tv" && !anime && releaseYear > 0 && releaseYear <= 2015 ? "vidlink" : "framextv";
}

export function watchSourceUrl(source: WatchSource, type: "movie" | "tv", id: string, frameUrl: string, season = 1, episode = 1): string {
  const safeId = encodeURIComponent(id);
  if (source === "vidlink") return `https://vidlink.pro/${type}/${safeId}${type === "tv" ? `/${season}/${episode}` : ""}`;
  if (source === "vidsrc") return `https://vidsrc.to/embed/${type}/${safeId}${type === "tv" ? `/${season}/${episode}` : ""}`;
  // Unavailable sources never navigate viewers to parked domains.
  return frameUrl;
}