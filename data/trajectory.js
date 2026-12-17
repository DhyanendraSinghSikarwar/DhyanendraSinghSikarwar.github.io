// Career Trajectory Timeline Data
const TRAJECTORY_DATA = [
  {
    id: "isb",
    role: "Data Scientist (Manager)",
    company: "Indian School of Business",
    location: "Hyderabad, India",
    flag: "🇮🇳",
    period: "Sep 2025 - Present",
    type: "work",
    colors: { light: "#003B71", dark: "#4A90D9" },
    logo: "assets/isb.jpg",
    link: "https://www.isb.edu/",
    description: "Managing ML-driven ^lead scoring^ across *3 academic programmes* at the Indian School of Business.",
    highlights: [
      "Built and deployed lead scoring models for 3 academic programmes; conversion on the top 900 scored leads rose from *3% to ~33%* (^11x^)",
      "Owned end-to-end ML pipelines (feature engineering, training, evaluation, deployment) scoring *~10K leads*",
      "Enabled the admissions team to prioritise high-propensity leads, versus the earlier approach of targeting *~1 lakh leads* across 3 outreach rounds"
    ]
  },
  {
    id: "codenote",
    role: "Data Scientist",
    company: "CodeNote It Sol Pvt Ltd",
    location: "Indore, India",
    flag: "🇮🇳",
    period: "Jan 2023 - Sep 2025",
    type: "work",
    colors: { light: "#7C3AED", dark: "#A78BFA" },
    logo: "assets/codenote.jpg",
    link: "",
    description: "Built ^Kreditz^ credit-eligibility scoring on European financial data, with a focus on code optimization, ML model development, and scalable API design.",
    highlights: [
      "Built credit-eligibility (`Kreditz`) scoring on European financial data; optimised code to cut processing time by *50%+*",
      "Migrated legacy logic to `Django` APIs with ^multiprocessing^, delivering *70% faster* execution",
      "Optimised complex `MySQL` queries via indexing and restructuring (*50%+* faster) and cut a Python categorisation script runtime by *50%*",
      "Developed `Scikit-learn` predictive models and scalable ingestion/transformation pipelines for high-volume datasets; served models via serialised artefacts behind APIs"
    ]
  },
  {
    id: "netlink",
    role: "Associate Data Analyst",
    company: "Netlink Soft Pvt Ltd",
    location: "Indore, India",
    flag: "🇮🇳",
    period: "Jan 2022 - Dec 2022",
    type: "work",
    colors: { light: "#0284C7", dark: "#38BDF8" },
    logo: "assets/netlink.jpg",
    link: "",
    description: "Business intelligence support: dashboard analysis, client data quality and secure reporting access.",
    highlights: [
      "Analysed dashboard usage and surfaced trends in `Excel`",
      "Resolved client ^data discrepancies^",
      "Managed `MySQL` access roles for secure reporting"
    ]
  },
  {
    id: "manit",
    role: "M.Tech, Industrial Design",
    company: "Maulana Azad National Institute of Technology",
    location: "Bhopal, India",
    flag: "🇮🇳",
    period: "Aug 2018 - Nov 2020",
    type: "education",
    colors: { light: "#B91C1C", dark: "#F87171" },
    logo: "assets/manit.jpg",
    link: "https://www.manit.ac.in/",
    description: "Master of Technology in ^Industrial Design^ from one of India's premier National Institutes of Technology. Qualified `GATE 2017` with *AIR 3423*.",
    score: "GATE AIR 3423"
  },
  {
    id: "lpu",
    role: "B.Tech, Mechanical Engineering",
    company: "Lovely Professional University",
    location: "Jalandhar, India",
    flag: "🇮🇳",
    period: "Aug 2011 - Nov 2015",
    type: "education",
    colors: { light: "#D97706", dark: "#FBBF24" },
    logo: "assets/lpu.jpg",
    link: "https://www.lpu.in/",
    description: "Bachelor of Technology in ^Mechanical Engineering^, building strong analytical and problem-solving foundations."
  }
];
