# Performance tests: PR-01 and PR-05 (Talking Trees)

**Tester:** Sean Kostlac  **Date:**  **Commit tested (`git log -1 --oneline`):**

## Requirements
- **PR-01:** The Talking Trees information page shall finish loading within 5 seconds for at least 95% of 20 test requests under the specified test network conditions.
- **PR-05:** The application shall initialize audio playback within 1.5 seconds of a user clicking the play button on a Talking Trees profile over a standard mobile 4G connection.

## Test conditions (the "specified test network conditions" / "standard mobile 4G")
- Google Chrome, Chrome DevTools network throttling preset **Fast 4G** (165 ms latency, 9 Mbps download).
- DevTools **Disable cache** ticked, so every request is a first visit.
- Production build served locally: `npm run build` then `npx vite preview --port 4000`.
- Page tested: `http://localhost:4000/talking-trees/yellow-birch` (the page a QR code opens).
- "Finished loading" = the page's load event has fired **and** the tree photo has fully downloaded.
- "Initialize audio playback" = time from the `play` event (the click) to the `playing` event (sound starts).
- PR-05 needs a recording at `public/audio/trees/en/yellow-birch.mp3`.

## Procedure
1. Build and start the site (commands above). Open the page in Chrome, open DevTools (Cmd+Option+I).
2. Network tab: tick **Disable cache**, choose **Fast 4G** in the throttling menu.
3. Sources tab → Snippets → New snippet, paste `pr01-pr05-timer.js`, save.
4. For each of the 20 runs: reload the page (Cmd+R), run the snippet (Cmd+Enter), click play on the page, then copy the two numbers from the Console into the table.

## Pass criteria
- PR-01 passes if at least 19 of 20 runs are 5000 ms or less.
- PR-05 passes if every run is 1500 ms or less.

## Results
| Run | PR-01 load (ms) | PR-05 play delay (ms) | Notes |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |
| 7 | | | |
| 8 | | | |
| 9 | | | |
| 10 | | | |
| 11 | | | |
| 12 | | | |
| 13 | | | |
| 14 | | | |
| 15 | | | |
| 16 | | | |
| 17 | | | |
| 18 | | | |
| 19 | | | |
| 20 | | | |

**PR-01:** __ / 20 runs within 5 s → PASS / FAIL
**PR-05:** __ / 20 runs within 1.5 s → PASS / FAIL
