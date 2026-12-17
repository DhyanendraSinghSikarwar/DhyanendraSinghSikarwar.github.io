// Overview Bio, Quick Facts and Competencies
const OVERVIEW_DATA = {
  // Overrides the auto-computed experience (shown in Quick Facts and the résumé header). Remove to auto-compute.
  experienceOverride: "5 Years",

  bio: "Data Scientist with *5 years* of experience building and deploying production ML for ^lead scoring^, ^credit risk^ and predictive analytics. Currently managing ML-driven lead scoring across *3 programmes* at the ^Indian School of Business^; previously shipped `Django`-served models and optimised data pipelines for *50-70% faster* runtimes. Strong in `Python`, `SQL` and `AWS`, with end-to-end ownership from feature engineering to deployment and monitoring.",

  // Quick Facts sidepanel. NOTE: "Current Position" and "Experience" are computed automatically
  // from TRAJECTORY_DATA (current role + summed work duration) and are prepended at render time.
  quickFacts: [
    { label: "Core Expertise",   value: "Data Science & Machine Learning" },
    { label: "Education",        value: "M.Tech, MANIT Bhopal" },
    { label: "GATE 2017",        value: "AIR 3423 · Score 65.29/100" },
    { label: "Awards",           value: "Growth Achiever, CodeNote (Dec 2024) · Team Excellence, Netlink (Mar 2022)" },
    { label: "Role Base",        value: "Hyderabad, India" }
  ],

  // Rated skill bars (max 12), used by the Dokra / Pattachitra résumé templates.
  // Each: { name: "Python", level: "Expert" | "Advanced" | "Proficient" | "Working" }
  skillBars: [],

  competencies: [
    {
      title: "ML & Statistics",
      icon: "brain-circuit",
      description: "^Classification^, ^Regression^, ^Clustering^, Feature Engineering, Hyperparameter Tuning, Model Evaluation, A/B & Hypothesis Testing, ^Bayesian Inference^."
    },
    {
      title: "Languages & Data",
      icon: "code-2",
      description: "`Python` (Pandas, NumPy, Scikit-learn), `SQL` (MySQL), `Shell`; `TensorFlow`, `PyTorch`, NLP. *50%+* processing time reduction via ^code optimization^."
    },
    {
      title: "MLOps & Cloud",
      icon: "server",
      description: "`Docker`, `MLflow`, CI/CD for ML, `Django` APIs, Model Monitoring; `AWS` (S3, Lambda, Redshift, SageMaker). *70% faster* execution after migrating legacy logic to Django APIs."
    },
    {
      title: "GenAI",
      icon: "sparkles",
      description: "^LLMs^, ^RAG^, `LangChain`, Vector Databases, Prompt Engineering."
    },
    {
      title: "BI & Tools",
      icon: "bar-chart-2",
      description: "`Tableau`, `Power BI`, `Streamlit`, `Plotly`, Git/GitHub, JIRA, Linux."
    },
    {
      title: "Databases & Pipelines",
      icon: "database",
      description: "`MySQL` optimization via indexing and query restructuring — *50%+* faster. Scalable ingestion/transformation pipelines for high-volume datasets."
    }
  ],

  // Languages — shown on the Overview tab and in the résumé. `level` is free text.
  // Example: { name: "English", level: "Professional" }
  languages: [],

  // Interests — plain strings, shown at the end of the Overview tab.
  interests: []
};
