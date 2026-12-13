# ♠ Spade Score

A fast, offline-first **Indian Rummy scorekeeper PWA** built for **7 Games** (Karnataka / Madras style), **250 Pool** (Syndicate), and **Custom** tables—with zero runtime dependencies.

🔗 **Live App:** [vinayskumar25507.github.io/Spade-Score](https://vinayskumar25507.github.io/Spade-Score/)

---

## Game Modes

| Mode | Format | Drops | Full / Wrong Show | Special Rules |
| :--- | :--- | :--- | :--- | :--- |
| **♠ 7 Games** | Fixed 7 rounds | Disabled | `130` pts (`260` on 2×) | **2× points** on Round 1 & Round 7 (enter raw hand pts; auto-doubled on save) |
| **♥ 250 Pool** | Elimination at `250` pts | `20` First / `40` Mid | `80` pts | Fair re-entry at `highest surviving score + 1` (locks above `229`); auto split-pot banner at 2–3 players |
| **♦ Custom** | Fixed, Pool, or Open | Optional (customizable) | Customizable | Toggle drops, drop penalties (including `0`), elimination limit, and 2× 1st/last rounds |

---

## Key Features

- **Indian Rummy Scoring Rules:** Only the round winner scores `0`; losing hands enforce a standard minimum **2-point** penalty.
- **Live Strategy Math on the Leaderboard:**
  - **Leader Safe Margin:** Tells `#1` the maximum points they can give to stay on top (e.g., `Ahead of #2 by 40 · Keep ≤ 39 pts to stay #1`), including exact raw hand points before a `2×` final round.
  - **Chaser Targets:** Shows every chasing player how much they trail by and what they need to overtake `#1`.
  - **Clear Tie Indicators:** Competition ranking (`#1`, `#1`, `#3`) with distinct colors for solo leader (gold), tied `#1` (sky blue), and other ties (purple).
- **Score Sheet & Head-to-Head Compare:**
  - Toggle between **Round Scores** and **Behind #1** cumulative gaps; tap any round to edit or safely delete (2-tap confirm).
  - Compare any two active players side-by-side with `1×` and `2×` catch-up math and round-by-round history.
- **Multiple Saved Matches (24h Auto-Expiry):** Pause up to **5** unfinished matches from the header Home button and resume them from the Home screen—each card shows mode, progress, pot, player roster, current leader, saved time, and remaining countdown.
- **Saved Groups & Late Players:** Save regular table rosters for 1-tap setup and add late joiners mid-match (`0 pts`, `High + 1`, or custom).
- **Optional Pot & Payout Tracking:** Track buy-ins (`₹20`–`₹500` presets or custom), automatic re-entry buy-in updates, Top 1 / Top 2 / Top 3 splits, and 1-tap **Copy WhatsApp Summary**.
- **Themes:** Switch seamlessly between **Midnight Felt** (Dark) and **Ivory Table** (Light).

---

## Offline & Privacy Architecture

- **100% Offline-Ready PWA:** All styling lives in a standalone `styles.css` (~19 KB) with zero external JS or CDN compilers. After one online load, the Service Worker (`sw.js`) serves the entire app offline and falls back to cache automatically if a mobile signal hangs past `1.5s`.
- **Automatic Local Persistence:** Active match state, current tab, unsaved round drafts, saved matches, saved groups, and theme preferences are stored strictly in your browser's `localStorage`. No accounts, tracking, or servers.

### Install as an App
- **Android (Chrome):** Open the live link → tap `⋮` → **Add to Home screen / Install app**.
- **iPhone / iPad (Safari):** Open the live link → tap **Share** → **Add to Home Screen**.

---

## Project Structure

```text
Spade-Score/
├── index.html      # App markup, rules engine, state & UI logic
├── styles.css      # Standalone compiled CSS & theme tokens
├── sw.js           # Offline Service Worker (Network-First + 1.5s timeout)
├── manifest.json   # PWA manifest
├── icon.svg        # Adaptive vector app icon
├── icon-180.png    # Apple touch icon
└── README.md
```

---

## Disclaimer

Spade Score is a **scorekeeping calculator only**. It does not promote, encourage, or facilitate gambling, and no real money is handled, stored, or transacted inside the app. Any real-money play is strictly for adults (**18+**) subject to applicable local laws. Play responsibly.

---

Made with ♠ ♥ ♦ ♣ by **Vinay S Kumar**
