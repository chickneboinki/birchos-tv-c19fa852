# Correct repository import

- [x] Bound DUB recovery scanning and release unloaded frame monitors; ignore ad failures during healthy playback.
- [x] Connect BingeAPI playback events and seeking to shared intro/outro and next-episode preferences.
- [ ] Confirm playback and memory use on the user's Firestick: requires the user's device.

- [x] Port qaisfluxx source URL formats and season-relative episode selection without replacing current Cloud bindings.
- [x] Stop forced Custom Player relay loading and preserve provider startup controls until playback begins.

- [x] Add a selectable FrameX-style player with all five requested sources and protected playback.
- [x] Verify signed-in source switching on desktop/mobile and control logic with focused checks.
- [ ] Verify custom controls against a live provider video: providers did not expose a playable video during the check.

- [x] Repair sports URL parsing, remove the unreachable source, and verify independent feed recovery.

- [x] Add independent sports and movies/TV proxy settings; preserve existing proxy selections and route sports playback through the selected relay.

- [x] Replace the sports server-function call with a public schedule endpoint shared by the guide and player.
- [x] Preserve a validated saved sports schedule during outages and retain automatic refresh.

- [x] Repair Watch Party 404 recovery and enable anime Dub in creation and active rooms.

- [x] Keep anime Sub/Dub choices visible across server selections and show unavailable/loading Dub status.

- [x] Import ghyd pages and sports while preserving Cloud connections and username/password with optional email.
- [x] Retain accurate DUB episode resolution and restore safe timestamp auto-skip alongside ghyd playback recovery.
- [x] Apply missing Cloud schema additions.
- [x] Run focused tests and a brief signed-in player check.
- [x] Record remaining live-provider or publishing limitations.

- [x] Fix wrong episodes on Sub, Dub and BingeAPI for absolutely-numbered shows like One Piece.

- [ ] Live provider playback and intro/outro seeking on the user’s device: blocked by provider/device verification, not tested by waiting on full video.
- [ ] Update published site: waiting for the user to republish.

- [x] Restore ghyd Sports links on desktop and mobile Home navigation.
- [x] Fix collapsed re-fullscreen player sizing and prevent overlapping fullscreen requests.
- [x] Advance immediately on outro skips, including relay-triggered skips.
