# Motion system

## Eclipse — 16 December 2026

### Opening

The opening uses a full-height black hole behind the HTML heading. The
prerendered picture selects a portrait or landscape WebP. Both are first
frames of the same shader, rendered with zero time and scroll progress.
The home page loads the WebGL 2 renderer only when motion is enabled.
The static image remains available on context loss or initialization failure.

The brighter left side and two narrow arcs give the disk an asymmetric
silhouette. Its radius stays fixed and the center rises at 20% of scroll speed.
The plasma and grains stay bright until 12% of the hero has scrolled, then
fade to the rim at 44%. A glint follows the rim clockwise to the edge of the
profile. The rim fades between 68% and 83%. Reversing scroll retraces the
same path.

The transparent canvas extends 32% below the opening. A shifting threshold in the gas shader
reveals the actual profile underneath, including the animated portrait.
The second draw pass adds 24,000 orbiting grains (8,500 on narrow screens)
inside the existing alpha mask. Three depth layers vary in speed, size and
response to the pointer. Six samples bend the grains into a curved wake,
tilt the gas and grains together, and displace the profile edge. The pointer
never adds particles. The cursor ring is 26px across and expands to 34px
on links, with at most 7px of magnetic pull. On hover, the title uses a
fixed-advance variable subset of Barlow Condensed. The hovered letter
reaches weight 800, its neighbors reach 680 and all return to 600 on exit.
This interaction is independent of scroll and the WebGL renderer.
Touch taps get a short impulse without capturing scroll. The renderer limits
draws to 60 fps, reduces resolution after sustained slow frames, and suspends
when the page is hidden or the canvas leaves the viewport. Global pause and
reduced motion use the static image. Project videos still use their own
playback controls.

### Page changes

The layout intercepts unmodified clicks and keyboard activation of links
to another registered route. The View Transitions update commits the
React Router destination, focus and scroll position before the new snapshot.
One ellipse moves across both frames in 560ms, from the left on desktop
and from below up to 650px. Visible headings skip their entrance during
the reveal. A new destination can interrupt the previous transition.

Back and forward restore the reading position immediately and play a
300ms light sweep when the path changes. Same-page anchors, downloads,
external links and the Mentup dialog keep their own behavior. Browsers
without View Transitions, global pause and reduced motion use direct
navigation. Prerendered links also work without JavaScript.

### Mentup

The three index links target focusable project sections. The first time
the court enters the viewport, two paths trace its perimeter in 800ms
after a 160ms delay. The center line draws over 400ms starting at 660ms.
At 720ms the stage settles by 8px over 520ms. The screen keeps its
independent scroll depth on wide screens with a fine pointer. The SVG
is fully drawn by default, including when motion is disabled.

### Local verification

- Reviewed five pages at 11 widths from 320 to 1920px in Chrome. Checked
  route navigation and history in Playwright Firefox and WebKit as well.
- Ran axe on all five pages at 1366 × 768 and 390 × 844 with reduced
  motion. All ten scans returned zero violations.
- Checked keyboard navigation, menu and preview focus, interruption,
  pause, touch emulation, PDF download and the no-JavaScript, no-WebGL
  and no-View-Transitions fallbacks. Mobile checks used desktop hardware.
- Local comparison captures and recordings are in
  `.design-review/eclipse/`. They stay outside the production build.

## Previous implementation — 28 September 2026

The motion follows the portfolio's physical materials: the MUSKI360 disk,
tilted photographic prints, the Mentup screen above its court, and the footer's
underlined invitation. Reading and navigation remain the stable layer. The existing
assets, copy, palette, layout and Lenis integration are preserved.

| Moment | Behavior and limits |
| --- | --- |
| Opening and route entrances | The two name lines open through a short mask. Selected headings and content settle by 24 px, once per page mount. Duration: 520–680 ms; stagger capped at 165 ms. Mobile uses 12 px and 420 ms. |
| Scroll depth | On wide screens with a fine pointer, the name travels up to 28 px, disk −48 px, label −20 px, and portraits ±22 px with ±1° of rotation. Scroll progress drives the effects directly; there are no pinned scenes. |
| Disk and project media | The disk responds within ±3° pitch and ±5° yaw. Its controls reset pointer tilt. The Mentup screen settles from a shallow perspective into its court; focus/hover pauses that scroll animation. |
| Navigation and feedback | Links draw their underline toward the destination; arrows move 3–5 px. The mobile index enters with 40 ms spacing. Keyboard focus settles the index immediately. Certificate rows no longer animate padding. |
| Footer | Hover or keyboard focus draws the underline in 380 ms. After 240 ms the arrow shrinks and its orbit draws over 500 ms. Text stays still. |

`src/components/motion/PageMotion.jsx` owns the one-shot entrances, pointer
updates and teardown. `src/styles/motion.css` owns scroll timelines and
interaction states. Timing tokens live in `src/styles/global.css`; page markup
opts into entrances with `data-reveal`. The footer uses CSS transitions only. No dependencies were added.

The implementation uses [Web Animations](https://developer.mozilla.org/en-US/docs/Web/API/Element/animate)
for entrances and guarded [CSS scroll timelines](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline)
for depth. Unsupported timelines retain the static composition. Missing
observers or animation APIs do not hide the HTML. Global pause and live system
reduced-motion changes cancel animations and return to native scrolling;
coarse pointers and widths below 901 px use the static depth composition.
Observers, listeners and pending pointer frames are removed on teardown;
completed entrance effects are released. No continuous JavaScript animation
loop was added.

### Historical verification (September 2026)

- `npm run lint`, `npm run build`, and `git diff --check` passed.
- Chrome: **92/92** behavioral, fallback and layout checks passed. Five routes
  were checked at 320, 390, 768 and 1440 px. Ten automated accessibility scans
  found no violations. Desktop and mobile screenshots were visually reviewed.
  Two additional checks confirm safe startup when CSS timing tokens are absent.
- Edge: **16/16** existing scroll/navigation checks passed, including wheel
  interruption, anchors, skip links, history, pause/resume and mobile menu locks.
- Local Lighthouse mobile run against the production preview: **95 performance,
  100 accessibility, 100 best practices, 100 SEO**. FCP 2.0 s, LCP 2.7 s,
  CLS 0, TBT 0 ms. These are local lab results, not field measurements.
- Production assets: JS **319.09 kB / 99.24 kB gzip**; CSS **42.26 kB / 9.43 kB
  gzip**. Safari and physical touch/trackpad hardware were not tested.

The local regression script is `.design-review/motion-check.mjs` (uses the
workspace's existing Playwright/Axe tools); run it with
`node .design-review/motion-check.mjs` while the production preview is on port
4173. Reports: `.design-review/motion-chrome.json`,
`.design-review/lenis-msedge.json`, `.design-review/lighthouse-motion.json`.
Screenshots: `.design-review/output/playwright/motion-*.png`. These local
artifacts follow the repository's existing ignored review-directory convention.
The timing-token fallback check is `.design-review/motion-style-check.mjs`.
