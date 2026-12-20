FULL AI GENERATED PLATFORM at the moment!

Use with caution and at own risk

Available in Polish and English (PL / EN switcher in the top bar).

[Polski](README.md) | **English**

# WIZJA — 3ds Max academy

An interactive, Polish-language platform for learning 3ds Max — from the first primitive to conscious lookdev and production rendering. The project is fully static: it runs from `index.html`, with no build step, no npm and no external images.

## Languages (PL / EN)

- The **PL | EN** switcher in the landing header and in the platform's top bar changes the language without reloading the page.
- The selected language is saved in `localStorage` under `wizja-lang`; you can also force it with the `?lang=en` or `?lang=pl` query parameter.
- Polish and English content sets (10 courses, 41 lessons) are loaded in parallel from PL files and the `assets/js/data/en/` directory; `i18n.js` swaps the active data sets and translates the interface.
- Progress, quizzes and notes (`wizja.v1`) are shared between both languages.

## How to run

1. Open `index.html` in a browser (double-click or `file:///.../3dsmax-academy/index.html`).
2. Click **Start for free** or **Enter the platform**.
3. Progress, quizzes and notes are saved locally in `localStorage` under `wizja.v1`.

No local server is needed. All paths are relative and the graphics are SVG/CSS.

## What the platform includes

- **10 courses** and **41 lessons** in two paths:
  - **3ds Max 3D** — Foundations, Hard-surface modelling, Arch-viz and interiors, Animation, Rigging and characters.
  - **Rendering and production** — PBR materials, Light and rendering, Production rendering, MAXScript, Final project.
- Lessons with content blocks: theory, keyboard shortcuts, exercises, warnings and interactive demos.
- **Quizzes** (4 questions per course) with explanations and best-score saving.
- **Playground** with four canvas tools:
  - camera and depth of field,
  - topology and TurboSmooth,
  - 3-point lighting setup,
  - PBR material (roughness, metallic, colour).
- **Learning dashboard**: progress, day streak, XP, levels, recommendations.
- **Course catalogue** with path and level filters plus search.
- **Badges** (12) and levels from Novice to Legend.
- **Search** (`Ctrl+K` or `/`) across courses and lessons.
- **Notes** for every lesson, saved automatically.
- Full keyboard support in search and hash-based SPA navigation.

## Project structure

```
3dsmax-academy/
├─ index.html                  # landing
├─ platform.html               # SPA app
├─ README.md
├─ README.en.md
└─ assets/
   ├─ css/
   │  └─ style.css             # design system, landing, platform
   └─ js/
      ├─ data.js               # data model, paths, badges, helpers
      ├─ courses-max.js        # 3ds Max foundations
      ├─ courses-max-2.js      # modelling, arch-viz
      ├─ courses-max-3.js      # animation, rigging
      ├─ courses-render.js     # PBR materials
      ├─ courses-render-2.js   # light, render, MAXScript
      ├─ courses-render-3.js   # final project
      ├─ data/en/              # English data sets
      ├─ icons.js              # SVG icon set
      ├─ tools.js              # interactive canvas tools
      ├─ platform.js           # routing, views, quizzes, progress
      └─ landing.js            # landing page rendering
```

## Course map

| Path | Course | Lessons |
| --- | --- | --- |
| 3ds Max 3D | 3ds Max foundations | 5 |
| 3ds Max 3D | Hard-surface modelling | 4 |
| 3ds Max 3D | Arch-viz and interiors | 4 |
| 3ds Max 3D | Animation and motion | 4 |
| 3ds Max 3D | Rigging and characters | 4 |
| Rendering and production | PBR materials and textures | 4 |
| Rendering and production | Light and rendering | 4 |
| Rendering and production | Production rendering | 4 |
| Rendering and production | MAXScript and automation | 4 |
| Rendering and production | Project: product visualisation | 4 |

Total: **10 courses**, **41 lessons**, about **39 hours** of material.

## How to add content

New courses are added in `courses-*.js` files through helpers from `window.WD`:

```js
c({
  id: "nowy-kurs",
  title: "New course",
  // ...
  modules: [{ title: "Module", lessons: [ l("x-01", "Topic", 12, 40, "Summary", [
    p("Paragraph"),
    list("Point 1", "Point 2"),
    demo("camera")
  ]) ] }],
  quiz: { title: "Quiz", questions: [/* ... */] }
});
```

Available blocks: `p`, `h`, `lead`, `list`, `steps`, `tip`, `warn`, `note`, `keys`, `quote`, `demo`, `exercise`.

Available demos: `camera`, `topology`, `light`, `material`. A new demo requires a function in `tools.js` and an entry in `DEMO_TITLES` in `platform.js`.

## Technology

- Pure HTML, CSS and JavaScript (classic scripts, no modules).
- Hash routing (`#/dashboard`, `#/course/:id`, `#/lesson/:id`, `#/quiz/:id`, `#/practice`, `#/badges`).
- `localStorage` as the only source of persistent state.
- Canvas 2D for interactive demos.
- No production dependencies and no build step.

## Status

Demo version. All lessons, quizzes, badges and tools work locally. PDF certificate generation is not part of this release.
