# hammsyyh-x-promo — entry notes

## The job

Make a short video that sends people to @hammsyyh_ for AI agents, Web3 and
crypto insights, post it natively on X from @Louis_yunlong, and hand in the
post's address. Places go by the post's views (counted views: up to 100, plus
100 more per like and per reply). Top 5 share $2. Deadline 2026-12-02 23:15
Beijing time.

## Creative decision (decided in this session)

- Hook in the first 1.5 seconds: a plain dark title card, "Follow @hammsyyh_ /
  AI agents · Web3 · Crypto" — the account name is on screen before anything
  else, so a scroller knows the point even muted.
- Middle (10 s): an AI-generated neon clip — a chrome robot hand reaching
  through a glowing network of BTC/ETH symbols. It is the visual metaphor for
  the subject: AI agents touching crypto, live and moving.
- End card (2 s): "@hammsyyh_ / AI agents · Web3 · Crypto insights / Follow
  for the signal, skip the noise" — the follow ask, repeated once.
- Vertical 9:16 (720×1280), 13.5 s total, H.264 + AAC — built for the phone
  feed, well inside X's 140 s limit.
- No voiceover: the post text carries the message, and the video works muted.

## How the video was made (in this session)

1. Generated the 10 s clip with the media video tool (prompt-led generation).
2. Built the title and end cards with ffmpeg drawtext (DejaVu Sans Bold).
3. Concatenated card + clip + card with ffmpeg into
   `video/hammsyyh-promo.mp4`, then checked its length, size and frames by eye.

## Status

- Video ready: `video/hammsyyh-promo.mp4` (13.5 s, 720×1280, 5.6 MB).
- Post text ready: `POST_TEXT.md` (207 chars, mention + play code + 4 tags).
- `POST.json` still has an empty url — it is filled in only after the user
  posts from @Louis_yunlong and sends back the post link. Never submit with
  a placeholder link.
- `main.ts` only copies `POST.json` to the output directory; the house reads
  the post itself for the score.
