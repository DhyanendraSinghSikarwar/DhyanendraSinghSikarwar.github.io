// FAQ Data — answers are grounded in the résumé (ISB, CodeNote, Netlink, projects).
const FAQS_DATA = [
  {
    question: "What are you working on at ISB?",
    answer: "I'm a *Data Scientist (Manager)* at the ^Indian School of Business^, managing ML-driven lead scoring across *3 academic programmes*.<br><br>I own the pipeline end to end — feature engineering, training, evaluation and deployment — scoring roughly *10K leads*. Conversion on the top 900 scored leads rose from *3% to ~33%* (^11x^).<br><br>It also changed how the admissions team works: instead of targeting ~1 lakh leads across 3 outreach rounds, they can prioritise high-propensity leads."
  },
  {
    question: "Tell me about your most impressive project.",
    answer: "Two stand out. The *ML-Powered Real Estate Intelligence Tool* is a complete system I built independently: a `Random Forest` price predictor (R²=0.901, MAE=0.116) with target encoding and 5-fold `GridSearchCV`; a `Streamlit`/`Plotly` dashboard over *246+ listings* showing a *25% premium* in top sectors; and a hybrid TF-IDF + location recommender returning top-5 matches.<br><br>The one I'm building now is the *Lead Intelligence Platform* — an end-to-end lead scoring platform with a ^RAG assistant^, using `PySpark` feature pipelines, `MLflow` tracking, `FastAPI` + `Docker` serving, `GitHub Actions` CI/CD, `AWS` (S3, ECS, EMR) and `Evidently` drift monitoring."
  },
  {
    question: "How did you achieve 50%+ processing time reduction at CodeNote?",
    answer: "Through a few concrete changes rather than one trick: optimising the code behind the `Kreditz` scoring work (*50%+* less processing time), cutting a Python categorisation script's runtime by *50%*, and tuning complex `MySQL` queries through indexing and restructuring (*50%+* faster).<br><br>The biggest single jump came from migrating legacy logic to `Django` APIs with ^multiprocessing^, which delivered *70% faster* execution."
  },
  {
    question: "How do you approach ML model deployment?",
    answer: "I own the path from feature engineering to deployment and monitoring, so I think about how a model will be served before I build it.<br><br>At CodeNote, models were served via serialised artefacts behind `Django` APIs. At ISB, the lead scoring pipelines run end to end in production. For my current platform project, I'm using `MLflow` for tracking, `FastAPI` + `Docker` for serving, `GitHub Actions` for CI/CD and `Evidently` for drift monitoring.<br><br>A model that is reliable, observable and maintainable beats a slightly more accurate one that fails silently."
  },
  {
    question: "What was the Kreditz project about?",
    answer: "`Kreditz` is a credit-eligibility scoring product built on European financial data. My work at CodeNote covered the pipeline behind it: scalable ingestion and transformation of high-volume datasets, `Scikit-learn` predictive models, and serving those models as serialised artefacts behind APIs.<br><br>The optimisation work — *50%+* faster processing and the move to `Django` APIs with ^multiprocessing^ (*70% faster*) — is what made it practical at production volumes."
  },
  {
    question: "What problems do you most enjoy solving?",
    answer: "Problems where the gap between a naive solution and a good one is large — and where the result changes what the business can do.<br><br>The ISB lead scoring work is a good example: moving from ~1 lakh leads across 3 outreach rounds to a prioritised list of high-propensity leads is a different way of working, not just a faster one.<br><br>I'm drawn to problems that span the business context, the data and the engineering trade-offs together."
  },
  {
    question: "Why do you write technical blogs?",
    answer: "Writing forces precision. Explaining something in writing — where you can't fill gaps with hand-waving — requires real understanding.<br><br>My posts, *Optimising Pandas Performance (EDA)* and *Maximising MySQL Performance*, came out of real optimisation work. Writing them up was how I made sure I understood what I'd done rather than just copying a fix. You can find them on my Medium."
  },
  {
    question: "How do you stay current with the field?",
    answer: "Deliberately and selectively. There's too much noise in ML to follow everything, so I focus on fundamentals and on building something with a new tool rather than only reading about it.<br><br>Right now that means going deeper on GenAI — `LLMs`, `RAG`, `LangChain` and vector databases — through my Lead Intelligence Platform project."
  }
];
