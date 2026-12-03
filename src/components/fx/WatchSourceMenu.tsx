import { ListVideo } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuRadioGroup, DropdownMenuRadioItem } from "@/components/ui/dropdown-menu";
import { WATCH_SOURCES, type SourceChoice, type WatchSource } from "@/lib/watch-sources";

export function WatchSourceMenu({ choice, active, onChange }: { choice: SourceChoice; active: WatchSource; onChange: (choice: SourceChoice) => void }) {
  const label = WATCH_SOURCES.find(source => source.id === active)?.label ?? "FrameXTV";
  return <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant="secondary" size="sm" aria-label="Select playback source" className="max-w-full border border-border shadow-md">
        <ListVideo className="size-4 shrink-0" /><span className="truncate">{choice === "auto" ? `Auto · ${label}` : label}</span>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" className="w-60 max-w-[calc(100vw-2rem)]">
      <DropdownMenuLabel>Select source</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuRadioGroup value={choice} onValueChange={value => {
        if (value === "auto" || WATCH_SOURCES.some(source => source.id === value && source.available)) onChange(value as SourceChoice);
      }}>
        <DropdownMenuRadioItem value="auto">Auto<span className="ml-auto text-xs text-muted-foreground">{label}</span></DropdownMenuRadioItem>
        {WATCH_SOURCES.map(source => <DropdownMenuRadioItem key={source.id} value={source.id} disabled={!source.available}>
          {source.label}{!source.available && <span className="ml-auto text-xs">Unavailable</span>}
        </DropdownMenuRadioItem>)}
      </DropdownMenuRadioGroup>
    </DropdownMenuContent>
  </DropdownMenu>;
}