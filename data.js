const PROFILE = {
  name: "Kaya Jeong",
  tagline: "Applied Data Scientist & Aerospace Systems Engineer",
  affiliation: "MS in Applied Data Science, University of Chicago",
  email: "kayajeong26@github.io",
  github: "https://github.com/kayajeong26",
  bio: `I build domain-grounded AI systems that connect physical/engineering constraints, operational tacit knowledge, and lightweight edge or multi-agent architectures. My work focuses on Industrial IoT, Aerospace MRO, Physics-Informed ML, and Human-AI Collaboration.`,
  focusAreas: [
    "Industrial IoT & Edge AI",
    "Ontology-Driven Agents",
    "Physics-Informed ML",
    "Human-AI Decision Systems"
  ]
};

const PILLARS = [
  { id: "all", label: "All Pillars (4)" },
  { id: "mro-iiot", label: "1. MRO Ontology + IIoT / Edge AI" },
  { id: "nlp-llm", label: "2. Applied NLP & Behavioral LLM" },
  { id: "physics-ml", label: "3. Core ML (Pricing & Airfoil)" },
  { id: "uchicago", label: "4. UChicago Coursework" }
];

const PROJECTS = [
  {
    id: "aircraft-mro-ontology",
    pillar: "mro-iiot",
    pillarLabel: "Pillar 1 · IIoT & Ontology Agent",
    short: "MRO-IIoT",
    title: "Aircraft MRO Ontology Agent & Edge IIoT Diagnostics",
    subtitle: "4-Layer Architecture: Sensor Telemetry (ONNX INT8) → Engineering Knowledge Graph → Tacit SCM Rules → Commercial METRIC Optimizer",
    status: "Ready to Push",
    selected: true,
    year: "2026",
    tags: ["Industrial IoT", "ONNX INT8", "DuckDB SQL", "Ontology", "Supply Chain"],
    summary:
      "End-to-end aerospace MRO decision prototype connecting NASA C-MAPSS FD001 turbofan sensor streams (DuckDB CTE/Window features + PyTorch 1D-CNN quantized to 0.2167 MB ONNX INT8, 3.0x faster inference) with an FAA-derived engineering ontology, tacit airline supply-chain heuristics, and a Commercial METRIC rotable optimizer. In a 30-day simulation, pre-emptive RUL alerts cut AOG downtime from 438.0 h to 24.0 h and total cost by 91.4% ($6.42M → $555.5K).",
    metrics: [
      { label: "ONNX INT8 Size", value: "0.2167 MB (-74.1%)" },
      { label: "Test RMSE (Capped 125)", value: "14.262 cycles" },
      { label: "30-Day Cost Reduction", value: "91.4% ($6.42M → $555.5K)" },
      { label: "METRIC Stocking (S*)", value: "6 → 1 unit ($25.2K/yr saved)" }
    ],
    links: [
      { label: "Live Demo", url: "demos/mro_dashboard.html", primary: true },
      { label: "GitHub (Pending Push)", url: "https://github.com/kayajeong26/aircraft-mro-ontology", primary: false }
    ]
  },
  {
    id: "when-losers-talk-nlp",
    pillar: "nlp-llm",
    pillarLabel: "Pillar 2 · Applied NLP & Behavioral LLM",
    short: "LosersTalk-NLP",
    title: "When Losers Talk: Turn-Aware NLP & Schema-Constrained LLM Coding",
    subtitle: "Automated Behavioral Finance Coding (Ontology Rubric → CoT + Pydantic JSON → Temporal Guardrails)",
    status: "Live on GitHub",
    selected: true,
    year: "2026",
    tags: ["Applied NLP", "Prompt Engineering", "Pydantic JSON", "Behavioral Finance", "SSRN 4266088"],
    summary:
      "Automated coding pipeline replicating the experimental transcript protocol from 'When Losers Talk' (SSRN 4266088, acknowledged research support). Replaces manual Excel coding across 160 dyadic investor conversations with a rubric ontology, Turn-Aware Chain-of-Thought + Pydantic Schema-Constrained JSON prompting, and deterministic temporal consistency guardrails—reproducing 'Winners Ask First' (50.0% vs 30.0%) and 'Release After Hearing' (66.7% vs 50.0%) patterns.",
    metrics: [
      { label: "Corpus Parsed", value: "160 Dyadic Conversations" },
      { label: "Winners Ask First", value: "50.0% vs 30.0% (Losers)" },
      { label: "Release After Hearing", value: "66.7% vs 50.0% (Losers)" }
    ],
    links: [
      { label: "GitHub Repo", url: "https://github.com/kayajeong26/when-losers-talk-nlp", primary: true },
      { label: "SSRN Paper", url: "https://ssrn.com/abstract=4266088", primary: false }
    ]
  },
  {
    id: "airport-servqual-nlp",
    pillar: "nlp-llm",
    pillarLabel: "Pillar 2 · Applied NLP & BI Dashboard",
    short: "Airport-SERVQUAL",
    title: "Global Airport Review SERVQUAL BI Dashboard (221 Hubs)",
    subtitle: "Hybrid Local NLP + DuckDB Advanced SQL + CoT/Pydantic LLM Extraction across 17,721 Reviews",
    status: "Live on GitHub",
    selected: true,
    year: "2026",
    tags: ["SERVQUAL", "DuckDB SQL", "Hybrid NLP + LLM", "BI Dashboard", "Logistic Regression"],
    summary:
      "Recovers 99.8%-missing staff/assurance/signage ratings from 17,721 Skytrax airport reviews across 741 global airports (221 hubs with 20+ reviews). Combines negation-aware local NLP (validated at r=0.4645 vs queuing ratings) with DuckDB CTE/Window SQL, Logistic Regression driver analysis (Tangibles +0.36, Assurance +0.27), and Gemini CoT + Pydantic pain-point extraction.",
    metrics: [
      { label: "Corpus Coverage", value: "17,721 Reviews (221 Hubs)" },
      { label: "NLP Validation", value: "r = 0.4645 (vs Queue)" },
      { label: "Top Rec Drivers", value: "Tangibles (+0.36) · Assurance (+0.27)" }
    ],
    links: [
      { label: "Live BI Dashboard", url: "demos/airport_servqual.html", primary: true },
      { label: "GitHub Repo", url: "https://github.com/kayajeong26/airport-servqual-nlp", primary: false }
    ]
  },
  {
    id: "airline-dynamic-pricing",
    pillar: "physics-ml",
    pillarLabel: "Pillar 3 · Core ML & Domain Modeling",
    short: "Pricing-ML",
    title: "Airline Fare Dynamic Pricing (~131K Records) with CFD-Inspired Gradient Features",
    subtitle: "Domain-Grounded Pricing Dynamics, SHAP Explainability & Leakage-Safe Constraint Tests",
    status: "Planned Mini-Upgrade",
    selected: true,
    year: "2025",
    tags: ["Dynamic Pricing", "SHAP", "Constraint Tests", "Time-Series"],
    summary:
      "Dynamic fare modeling across ~131K airline pricing records adapting gradient-field concepts from computational fluid dynamics to capture competitive fare pressure and booking-curve steepness, paired with SHAP attribution and planned leakage/monotonicity unit tests.",
    metrics: [
      { label: "Dataset Scale", value: "~131K fare records" },
      { label: "Feature Design", value: "CFD Gradient Adaptation" },
      { label: "Interpretability", value: "SHAP + Constraint Tests" }
    ],
    links: [
      { label: "Planned Repo", url: "https://github.com/kayajeong26", primary: false }
    ]
  },
  {
    id: "airfoil-surrogate",
    pillar: "physics-ml",
    pillarLabel: "Pillar 3 · Physics-Informed ML",
    short: "Airfoil-UQ",
    title: "Aerodynamic Airfoil Surrogate Model & Uncertainty Quantification",
    subtitle: "RF, GPR, XGBoost & MLP Comparison with Sensor Noise & Broken-Assumption Analysis",
    status: "Planned Mini-Upgrade",
    selected: false,
    year: "2025",
    tags: ["Physics-Informed ML", "Gaussian Process", "Uncertainty Quantification", "Error Analysis"],
    summary:
      "Comparative surrogate modeling of airfoil aerodynamic performance across Random Forest, Gaussian Process Regression, XGBoost, and MLP. Expanding with controlled simulation/sensor noise injection and GPR predictive uncertainty analysis under out-of-distribution regimes.",
    metrics: [
      { label: "Models", value: "RF · GPR · XGBoost · MLP" },
      { label: "Focus", value: "Surrogate Accuracy & UQ" }
    ],
    links: [
      { label: "Planned Repo", url: "https://github.com/kayajeong26", primary: false }
    ]
  },
  {
    id: "uchicago-msads-projects",
    pillar: "uchicago",
    pillarLabel: "Pillar 4 · UChicago MS-ADS",
    short: "MS-ADS",
    title: "University of Chicago Applied Data Science Portfolio",
    subtitle: "Curated Coursework Projects: Problem Formulation, Methodology & Quantitative Evaluation",
    status: "Planned Consolidation",
    selected: false,
    year: "2025–2026",
    tags: ["Applied Statistics", "ML Systems", "Data Engineering", "UChicago"],
    summary:
      "Structured collection of graduate data science projects from the University of Chicago MS-ADS program, documented with reproducible pipelines, statistical validation, and visual error analysis.",
    metrics: [
      { label: "Program", value: "UChicago MS-ADS" },
      { label: "Format", value: "Reproducible Case Studies" }
    ],
    links: [
      { label: "Planned Repo", url: "https://github.com/kayajeong26", primary: false }
    ]
  }
];
