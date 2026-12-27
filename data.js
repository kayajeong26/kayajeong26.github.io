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
  { id: "multi-agent", label: "2. Mind Ontology + Multi-Agent" },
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
    id: "job-simulator",
    pillar: "multi-agent",
    pillarLabel: "Pillar 2 · Multi-Agent & Mind Ontology",
    short: "JobSim",
    title: "Mind Ontology & Multi-Agent Hiring Evaluation System",
    subtitle: "Stakeholder-Cloned Agents + Automated ATS Radar & Structured Verification",
    status: "Next Up (Cleanup & Push)",
    selected: true,
    year: "2026",
    tags: ["Agentic AI", "Multi-Agent Orchestration", "Mind Ontology", "Automated Reasoning"],
    summary:
      "Multi-agent hiring evaluation and career decision pipeline that models domain-specific HR, Hiring Manager, and Technical Advisor personas using structured ontology schemas. Automates role matching, gap verification, and iterative resume/interview reasoning while isolating sensitive user data.",
    metrics: [
      { label: "Architecture", value: "Multi-Agent Pipeline" },
      { label: "Knowledge Layer", value: "Role/Domain Mind Ontology" },
      { label: "Automation", value: "ATS Radar + Verification" }
    ],
    links: [
      { label: "Planned Repo", url: "https://github.com/kayajeong26", primary: false }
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
