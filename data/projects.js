// Projects Data — sourced from Dhyanendra's resume (Projects section)
// Each entry: id, title, period (optional), tags (tech stack pills), summary, highlights (bullets), link (optional)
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
