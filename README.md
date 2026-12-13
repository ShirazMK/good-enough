# ⏱️ Good Enough

**A focus timer for perfectionists.** Fixed sessions keep you moving, a small budget of extra time lets you finish that one last step, and your break grows with the work you actually did.

🌐 **Live:** https://shirazmk.github.io/good-enough

![Good Enough: the timer over a full-page beach](assets/after.png)

## Why I built it

I'm a perfectionist. Normal Pomodoro timers interrupt me exactly when I'm one step away from finishing, and without a timer I never stop polishing. So I built a timer that is flexible, but only a little, and never forever.

## Before and after

The timer used to be a ring next to a side panel. Now the whole page is a beach: the water is the time you have left, and the tide goes out as the session runs down.

| Before | After |
|---|---|
| ![The old design: a progress ring with a side panel](assets/before.png) | ![The new design: waves over the whole page](assets/after.png) |

## Features

- [x] Countdown timer that stays accurate even in background tabs
- [x] Session lengths from 25 to 90 minutes, remembered between visits
- [x] A full-page beach: waves surge in and out, bubbles rise, and the tide goes out as the time runs down, uncovering the sand
- [x] Limited pauses (one per 25 minutes, 3 minutes each) that resume by themselves
- [x] "Just one more step": +5 / +10 minutes from a limited budget, with messages that get sassier
- [x] Breaks that grow with the time you actually worked
- [x] Adjustable break length with a friendly, research-based hint
- [x] Today's stats: sessions, focus time, extra time and pauses
- [x] Session settings, budget and stats in a drawer that slides in from the top bar
- [x] A soft chime when a session or break ends
- [x] A notification that pops up over other tabs and apps when a session or break ends
- [x] Deep purple dark mode and a soft lavender light mode (palette from #845EC2), following your system setting by default
- [x] Colour-blind palettes (protanopia, deuteranopia, tritanopia, monochromacy), checked with a colour vision simulator
- [x] Keyboard shortcuts: Space to start or pause, R to reset
- [x] "Why this rhythm?" pop-up with links to the research
- [x] Unit tests for the rules

## The rules

| Session | Extra time | Pauses (3 min each) | Recommended break |
|---|---|---|---|
| 25 min | 10 min | 1 | 5 min |
| 35 min | 15 min | 1 | 7 min |
| 50 min | 25 min | 2 | 10 min |
| 60 min | 30 min | 2 | 12 min |
| 75 min | 15 min | 3 | 15 min |
| 90 min | 0 min | 3 | 18 min |

- **Extra time** is half the session, rounded down to steps of 5, but a session never goes past 90 minutes in total.
- **Pauses**: one per full 25 minutes, each at most 3 minutes.
- **Break**: one fifth of the minutes actually worked, at least 5. You can adjust it between 3 and 30 minutes.

## The research behind it

- Scheduled breaks led to similar results in less time, and a better mood, than self-chosen breaks ([Biwer et al., 2023](https://doi.org/10.1111/bjep.12593))
- Strict Pomodoro breaks made fatigue rise faster, so a little flexibility helps ([Pomodoro, Flowtime and self-regulated breaks](https://pmc.ncbi.nlm.nih.gov/articles/PMC12292963/))
- Interrupted work gets done faster, but with more stress ([Mark, Gudith and Klocke, 2008](https://doi.org/10.1145/1357054.1357072))
- Micro-breaks under 10 minutes reduce fatigue, and harder work needs longer breaks ([Albulescu et al., 2022](https://doi.org/10.1371/journal.pone.0272460))
- Attention may rise and fall in cycles of about 90 minutes. This is debated, so it's only used as a maximum ([Basic rest–activity cycle](https://en.wikipedia.org/wiki/Basic_rest%E2%80%93activity_cycle))

## How it works

- **End-time timer:** instead of counting down second by second, the app stores *when* the session ends and calculates the time left on every tick. It stays accurate when the browser slows down background tabs, and adding time is just `endTime += minutes`.
- **A clock in a Web Worker:** browsers slow down timers in hidden tabs (Chrome: down to once a minute), which would make the chime and notification late. Timers inside a Web Worker aren't slowed down like that, so a tiny worker does the ticking.
- **The beach is pure CSS and SVG:** three copies of one wave shape, each sliding side to side (`transform`) and surging up and down (`translate`) at its own speed. `main.ts` only sets one variable, `--level`, from 1 (full session left) to 0, and the water slides down to match. Foam is a `drop-shadow` along the crests, and people who prefer reduced motion get still water.
- **Colour palettes as CSS variables:** the theme (`data-theme`) and the colour vision choice (`data-vision`) are attributes on `<html>`. Each combination only overrides a few variables like `--focus` and `--break`, and the whole page follows.
- **State machine:** the app is always in exactly one phase (`idle`, `focus`, `paused`, `focus-done`, `break`, `break-done`), and `render()` draws the screen from that state.
- **Rules as pure functions** in `src/budget.ts`, separate from the user interface and covered by unit tests.
- **No frameworks:** plain TypeScript, HTML and CSS.

## Tech

TypeScript · HTML · CSS · Web Audio API · Notifications API · Web Workers · localStorage · Node.js test runner · Prettier · GitHub Pages

## Project structure

```
index.html              page structure
css/style.css           styles (pink = focus, teal = break, gold = extra time)
src/main.ts             timer, state machine and user interface
src/budget.ts           the rules: extra time, pauses, break length
src/storage.ts          today's stats in localStorage
src/sound.ts            the chime (Web Audio API, no sound files)
src/notify.ts           the pop-up notification when a session or break ends
src/theme.ts            dark/light mode
src/vision.ts           colour-blind palettes picker
js/                     compiled JavaScript (generated by tsc, loaded by the browser)
tests/                  unit tests for the rules
assets/                 favicon and screenshots
```

## Run it locally

```bash
npm install
npm run watch    # compiles TypeScript from src/ to js/ on every save
npm test         # builds and runs the unit tests
npm run format   # formats the code with Prettier
```

## License

[MIT](LICENSE) © 2026 Chiraz Mejhed
