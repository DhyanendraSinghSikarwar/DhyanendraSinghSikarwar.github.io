// Projects — personal & open-source work.
// Each project renders as a card (logo · title → badges → summary → highlights → tech →
// screenshots → links) and is also curated into the PDF export, between Career Trajectory
// and Education.
//
// Text fields (summary, highlights) support the same inline markers as the rest of the
// site:  *number* → coloured figure   ^skill^ → highlight   `software` → pill.
// (In the printed PDF every marker renders as bold blue.)
//
// ─────────────────────────────────────────────────────────────────────────────
// PROJECTS_CONFIG — section-wide switches. Nothing below is hard-coded in
// index.html: change it here (or drop a file in assets/) and the page follows.
// ─────────────────────────────────────────────────────────────────────────────
const PROJECTS_CONFIG = {
  // Cards flagged `featured: true` are pulled to the top of the section, in data order,
  // and get the accent treatment below. Set `enabled: false` to render one flat list.
  featured: {
    enabled: true,
    label: "Hero project",       // chip text on a featured card ("" hides the chip)
    icon: "star"                 // any Lucide icon name
  },

  // Optional headings above each group. Set a heading to "" or null to hide that heading.
  groups: {
    featured: { heading: "Hero projects", sub: "The three I put the most into" },
    rest:     { heading: "Other projects", sub: "" }
  },

  // GitHub badges, read live from each project's README (the `repo` field below).
  // Cached in localStorage, so repeat visits paint them with no layout shift.
  badges: {
    enabled: true,
    source: "readme",        // "readme" = parse the repo README | "data" = only use per-project `badges`
    branch: "HEAD",          // ref to read the README from ("HEAD" follows the default branch)
    readmePath: "README.md",
    headerOnly: true,        // only scan the README header (before the first --- or ## ) — keeps inline screenshots out
    max: 6,                  // per project; 0 = unlimited
    cacheHours: 12,          // re-fetch only after this long
    height: 20,              // rendered badge height in px
    // An image only counts as a badge if its host is listed here. This is a safety
    // allowlist as much as a filter — a README is remote content.
    allowHosts: [
      "img.shields.io",
      "badgen.net",
      "badge.fury.io",
      "codecov.io",
      "coveralls.io",
      "github.com",          // Actions status badges (…/workflows/….yml/badge.svg)
      "raw.githubusercontent.com"
    ],
    // Badges whose alt text contains any of these (case-insensitive) are dropped.
    exclude: [],
    label: "Repository badges"
  },

  // Screenshot gallery tile presets. `gallery:` on a project picks one by name;
  // add your own freely — the values feed CSS custom properties, so any valid
  // CSS length / aspect-ratio / object-fit works.
  gallery: {
    default: "wide",
    tiles: {
      // Landscape UI screenshots.
      wide:   { min: "210px", max: "1fr",   aspect: "16 / 10", fit: "cover", position: "top" },
      // Portrait poster / cover artwork.
      poster: { min: "120px", max: "180px", aspect: "2 / 3",   fit: "cover", position: "center" },
      // Phone screenshots (about 9 : 19).
      phone:  { min: "130px", max: "190px", aspect: "9 / 19",   fit: "cover", position: "top" },
      // Anything that must not be cropped (diagrams, logos, wide charts).
      full:   { min: "210px", max: "1fr",   aspect: "16 / 10", fit: "contain", position: "center" }
    }
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// A note on image sources.
//
// Screenshots and logos below are hot-linked straight from each GitHub repo via
// raw.githubusercontent.com, so updating a repo updates this page — no copies to
// re-sync. GitHub serves them with a real image content-type, CORS `*` and a
// 5-minute cache, so a pushed change shows up here within minutes.
//
//   https://raw.githubusercontent.com/<owner>/<repo>/HEAD/<path-in-repo>
//
// `HEAD` tracks the repo's default branch; pin a tag or branch instead if you'd
// rather the résumé not move when the repo does. Any src is just a string, so a
// local `assets/…` path works exactly as well — the résumé's own screenshots
// below use local paths because they live in this repo. A tile whose image fails
// to load is dropped from the gallery rather than left broken.
// ─────────────────────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────────────────────
// Per project:
//   id          unique slug (stable — the PDF export keys its saved choices off this)
//   name        display title
//   tagline     one short line under the title
//   featured    optional; true pulls the card into the "hero" group up top
//   status      small badge, e.g. "Active" / "Live" / "Alpha"
//   period      optional date/label shown beside the status badge
//   wip         optional; true renders the "in progress" treatment (no dead links)
//   colors      { light, dark } brand accent, like TRAJECTORY_DATA
//   logo        optional mark shown beside the title (assets/…); logoDark = dark-theme variant
//   icon        optional Lucide icon used as the mark when there's no logo file
//   repo        "owner/name" — the source for auto-fetched README badges
//   badges      optional [{ alt, src, href }] — used when auto-fetch is off or finds nothing
//   summary     paragraph (markers supported)
//   highlights  optional bullet list (markers supported)
//   tech        optional stack pills
//   links       [{ label, href, icon }] — first entry is treated as the primary/repo link in the PDF
//   note        optional muted chip (used for WIP projects with nothing to link yet)
//   gallery     optional tile preset name from PROJECTS_CONFIG.gallery.tiles (default "wide")
//   screenshots [{ src, alt, gallery? }] — shown in a gallery; click opens a lightbox.
//               `gallery` on one shot picks a different tile preset for it; shots with the
//               same preset sit together, in order of first appearance.
const PROJECTS_DATA = [
  {
    id: "lead-intelligence",
    title: "Lead Intelligence Platform (in progress)",
    icon: "brain-circuit",
    tags: ["PySpark", "MLflow", "FastAPI", "Docker", "GitHub Actions", "AWS", "RAG"],
    summary: "End-to-end ^lead scoring platform^ with a ^RAG assistant^, currently in progress.",
    highlights: [
      "`PySpark` feature pipelines, `MLflow` tracking, `FastAPI` + `Docker` serving",
      "`GitHub Actions` CI/CD, `AWS` (S3, ECS, EMR) and `Evidently` drift monitoring"
    ],
    link: ""
  },
  {
    id: "real-estate-intel",
    title: "ML-Powered Real Estate Intelligence Tool",
    icon: "home",
    tags: ["Python", "Scikit-learn", "Streamlit", "Plotly", "GridSearchCV"],
    summary: "End-to-end ML system for real-estate price prediction, market insight visualization, and property recommendation — built and shipped independently.",
    highlights: [
      "Developed a `Random Forest` price predictor (^R²=0.901^, ^MAE=0.116^) using target encoding, tuned via `GridSearchCV` (5-fold cross-validation)",
      "Built an interactive `Streamlit`/`Plotly` dashboard covering *246+* property listings; geospatial heatmaps revealed *25%* premium pricing in top sectors",
      "Created a hybrid recommender system combining `TF-IDF`, price scaling, and location proximity — generating top-5 property matches via weighted cosine similarity"
    ],
    link: ""
  },
  {
    id: "interactive-resume",
    title: "Interactive Résumé Template",
    icon: "file-text",
    tags: ["HTML", "Tailwind CSS", "JavaScript", "Lucide Icons", "GitHub Pages"],
    summary: "The very site you're reading — a single-page, ^dependency-free^ interactive résumé hosted free on `GitHub Pages`. No build step, no framework: static HTML, a CDN `Tailwind` copy, `Lucide` icons, and plain JavaScript data files that drive every section.",
    highlights: [
      "Fully ^data-driven^ architecture — Overview, Career Trajectory, Projects, FAQ and Recommendations all render from small `data/*.js` files, so content updates never touch the rendering logic",
      "Custom-built ^Résumé Builder^: toggle sections on/off, edit text inline, and export to `PDF`/Print or `DOCX` — all client-side, no backend",
      "^Light/dark theming^ with persisted preference, a Z-pattern career timeline with expandable cards, and a fully responsive glassmorphic layout",
      "Built-in ^\"Ask about my work\"^ canned Q&A widget — keyword-matched answers sourced straight from the site's own data, no API required"
    ],
    link: "https://github.com/DhyanendraSinghSikarwar/DhyanendraSinghSikarwar.github.io"
  }
];
