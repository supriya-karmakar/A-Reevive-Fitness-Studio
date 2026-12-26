# A Reevive Fitness Studio — React + Vite

A React port of the single-file Tailwind landing page. Same design, copy, SEO meta/JSON-LD and behaviour.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build locally
```

## Stack

React 19 · Vite · Tailwind CSS 3 (same theme tokens as the original: `obsidian`, `acid`, `coolgray`, Barlow Condensed + Inter)

## Structure

```
index.html                 SEO meta, Open Graph, JSON-LD (ExerciseGym + FAQPage), Google Fonts
src/
  data.js                  Programs, routine builder, reviews, wave-chart data + helpers
  index.css                Tailwind layers + the original custom CSS (grain, stroked text, accordions…)
  context/StudioContext    Shared state: booking modal, toast, programs selection, jump-to-service
  hooks/                   useReveal, useActiveSection (right-edge rail), useScrollLock
  components/
    Navbar                 Floating pill nav + mobile slide-over drawer
    ProgressRail           Desktop section index
    Hero · Standard · Spotlight · CtaBanner · Footer · MobileBar
    Programs               Accordion directory + sticky live stage
    Blueprint              3-column routine builder + 7-day strip
    Reviews                Rating bars + quote carousel
    Visit                  SVG daily-flow chart + map + contact card
    Faq                    Single-open accordion
    TrialModal · Toast     Booking form with validation, confirmation state
```

## Notes

- Interactive pieces that were DOM-manipulating functions in the original (`renderProgramDirectory`, `setBlueprint`, `renderCrowdWaveSVG`, `goToQuote`, …) are now React state.
- Edit `ADDRESS` / `DIRECTIONS_URL` in `src/data.js` to change location links site-wide.
