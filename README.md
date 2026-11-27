# Kevin Aguila — Portfolio

A single-page, dependency-free portfolio for Kevin Aguila. Dark, fast, and ready for GitHub Pages.

Live site (after upload): <https://kairu.github.io>

## Contents

```
portfolio/
├── index.html                 Page structure and all written content
├── css/styles.css             Design tokens, layout, components, responsive rules
├── css/motifs.css             Generated cover artwork for the project deck
├── js/app.js                  Project data, coverflow deck, skills orbit, filters, modal, nav, hero rotation
├── assets/
│   ├── Kevin_Aguila_Resume.pdf
│   ├── headshot.jpg           Placeholder portrait — replace with your photo
│   └── favicon.svg
├── .nojekyll                  Tells GitHub Pages to serve files as-is
└── README.md
```

No build step. No npm install. No frameworks. Open `index.html` or serve the folder and it works.

## Preview locally

From the folder that contains `portfolio/`:

```powershell
python -m http.server 8000 --directory portfolio
```

Then open <http://localhost:8000>.

Or from inside this folder:

```powershell
python -m http.server 8000
```

## Deploy to GitHub Pages

1. Create a repository named `kairu.github.io` under the `kairu` GitHub account.
2. Upload the **contents** of this folder (`index.html`, `css/`, `js/`, `assets/`, `.nojekyll`, `README.md`) to the repository root.
3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. Wait for the deployment badge, then visit <https://kairu.github.io>.

Updates are just file replacements in the repository. No Actions workflow is needed.

## Make it yours

### Add your photo

Replace `assets/headshot.jpg` with a portrait crop. A 4:5 aspect ratio works best (for example 800 × 1000 px or 1200 × 1500 px). The layout crops to fit automatically.

If the file is missing or fails to load, the hero falls back to a styled "KA" monogram card. To edit the placeholder artwork text instead, update `assets/headshot.jpg` directly.

The placeholder file currently shipped is a generated dark gradient card with "YOUR PHOTO GOES HERE". It is intentionally replaceable.

### Update the resume

Replace `assets/Kevin_Aguila_Resume.pdf` with the new PDF, keeping the same filename. Both resume buttons update automatically.

### Edit projects

All nine projects live in the `projects` array at the top of `js/app.js`. Each entry uses:

```js
{
  id: 'rydex',
  title: 'RydeX',
  tagline: 'Peer-to-peer vehicle rental marketplace',
  description: 'Longer description shown in the details modal.',
  highlights: ['Point one', 'Point two', 'Point three'],
  tech: ['Angular', 'FastAPI', 'PostgreSQL'],
  category: 'web',          // 'web' | 'mobile' | 'ai'
  featured: true,           // adds the Featured tag to the card
  status: 'Production-style build',
  github: 'https://github.com/kairu/rydex',
  badge: 'RX',              // two-letter monogram on the card
  visual: 'map'             // generated cover motif
}
```

- Add a project by appending an object to the array. Filter counts and the coverflow deck update automatically.
- To feature a project, set `featured: true`. Featured projects receive a tag but keep their place in the deck.
- `visual` selects a generated cover motif: `map`, `pos`, `ocr`, `planner`, `chart`, `scanner`, `cases`, `survey`, or `terminal`. Motif markup lives in `visualMarkup()` in `js/app.js`; styling lives in `css/motifs.css`.
- Repository URLs are currently assumed as `https://github.com/kairu/<repo>`. Update `github` if the actual repo names differ (`avida`, `succentra`, `pagibig-scraper`, `python`, and so on).

### Project coverflow deck

The Projects section uses a 3D coverflow deck instead of a grid or marquee.

- The center card is active; adjacent cards peek behind it on desktop and tablet. On mobile, side cards are hidden and the arrow controls overlay the visual.
- Navigate with the arrows, dots, visible side cards, `ArrowLeft`/`ArrowRight`, `Home`/`End` when the deck is focused, or a horizontal pointer drag.
- Autoplay advances every 5 seconds and starts on every visit, including when the OS has reduced motion enabled. Hovering does not pause it.
- Autoplay pauses while focus is inside the deck, during a drag, while a project modal is open, while the tab is hidden, and while the deck is offscreen. The labelled Pause/Play button blocks autoplay until Play is pressed.
- Filtering re-renders the deck and resets it to the first matching project. If only one project matches, the arrows, dots, and autoplay control hide.
- Under `prefers-reduced-motion`, card transitions shorten to 300ms but autoplay still runs.
- `Details` opens the existing project modal with the full description, highlights, status, and links.

### Skills orbit

The Skills section is generated from the six `.skill-group` blocks in `index.html`. Those blocks remain in the page as the no-JavaScript fallback.

- Edit a category heading, its chips, or its `data-description` in `index.html`; the orbit nodes and detail panel are built from that markup.
- To add a category, copy one `.skill-group`, give it an `h3`, and add at least one chip. The orbit distributes nodes around the ring automatically.
- The orbit makes one clockwise revolution every 48 seconds. Frontend starts at 12 o'clock; each category becomes active as it enters a small top zone, about every 8 seconds.
- Automatic selection updates the detail panel softly and does not pulse, move focus, or announce. Selecting a node manually by click or keyboard is immediate and fires the full pulse and live announcement.
- Motion pauses on orbit hover or keyboard focus, when the orbit is offscreen, when the tab is hidden, or when the Pause button is pressed. The Pause/Play control sits at the top-right of the orbit stage.
- Under `prefers-reduced-motion`, the orbit still auto-plays with the Pause/Play control visible, and the orbit rings, node pulse, core flash, and detail animations remain active. Other non-essential motion is reduced.
- Selecting a different category manually fires a short orbital pulse: an expanding ring, a small node pop, a core flash, and a staggered chip entrance. Automatic changes reuse the detail fade without the pulse.
- The rings drift slowly when motion is active. The orbit and rings pause on hover, keyboard focus, offscreen, hidden tab, or Pause.
- The detail panel lists the real tools from the selected group. No proficiency scores or percentages are shown.
- Delete `initSkillsOrbit()` from `js/app.js` to return to the static grid.

### Edit written content

- Hero, about, skills, experience, education, certifications, and contact live directly in `index.html`.
- Section order is the order of the `<section>` elements inside `<main>`.
- Keep one `<h1>` (the name) and use `<h2>` for section headings.

### Change the look

Design tokens are at the top of `css/styles.css`:

```css
:root {
  --bg: #07080c;
  --surface: #0d0f16;
  --text: #f2f4f8;
  --muted: #8b93a7;
  --violet: #8b5cf6;
  --cyan: #22d3ee;
}
```

Changing `--violet` and `--cyan` updates the gradient accents throughout. The theme is dark-only by design.

## Accessibility and performance notes

- Skip link, semantic landmarks, single `h1`, visible focus styles.
- Filters expose `aria-pressed`; the modal traps focus, closes on Escape or backdrop click, and restores focus to the trigger.
- The skills orbit is a labelled group of native buttons with `aria-pressed`; selections update a labelled detail region. Manual selection announces the category and tool count through a polite live region; automatic selection stays silent and never moves focus.
- The deck exposes a labelled region, live slide status, labelled controls, and keyboard navigation; it pauses on focus so autoplay never moves content while a control is being used.
- `prefers-reduced-motion` disables scroll reveals, the rotating role text, and other non-essential animation. The Skills orbit still auto-plays, including its rings, pulse, and detail animations, with the Pause/Play control available. Deck autoplay still advances with 300ms transitions and a labelled Pause/Play control.
- The skills orbit and ring pause on hover, focus, offscreen, hidden tab, or user Pause.
- The scroll experience adds a top progress line, an active-section label rule, a faint drifting aura, and a slim themed scrollbar. It does not hijack or snap scrolling.
- Under `prefers-reduced-motion`, the skills orbit, pulse, and detail animations remain active, while aura movement and the section-rule transition are removed; the progress line still tracks position.
- The scroll effect uses one passive listener and `requestAnimationFrame`, updating only transforms.
- The site works without JavaScript except for the project gallery, which shows a `noscript` note; the Skills section falls back to its static grid.
- Only external requests are Google Fonts (Space Grotesk, Inter, JetBrains Mono).
- Lighthouse (mobile): the pre-feature baseline was Performance 94. Recent runs after this work measured 86–87 (host under load; Total Blocking Time 300–440ms), and a control build with the Skills orbit removed measured 86 on the same machine, so the drop is environmental rather than a regression. Accessibility 100, Best Practices 100, SEO 100. The uncompressed local Python server can also add network overhead; GitHub Pages serves compressed assets.

## Privacy

The phone number from the resume is intentionally not published. Contact is email and GitHub only.
