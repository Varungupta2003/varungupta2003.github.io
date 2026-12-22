// Single source of truth. Every description and number below comes from the repo's own
// description/README — nothing is invented. Repos with a results explorer live in explorers.ts.
export type Accent = "blue" | "amber" | "teal" | "coral" | "violet";

export interface Project {
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  demoUrl?: string;
  icon: string;
  accent: Accent;
  dept: string;
}

const gh = (repo: string) => `https://github.com/Varungupta2003/${repo}`;

export const departments = [
  { id: "fraud", index: "01", title: "Fraud & Risk Intelligence", description: "imbalanced data, risk metrics, backtesting" },
  { id: "mlsys", index: "02", title: "ML Systems & Data Engineering", description: "SQL, serving, Spark, pipelines" },
  { id: "nlp", index: "03", title: "NLP & Language Systems", description: "classification, retrieval, summarisation" },
  { id: "agentic", index: "04", title: "Agentic & Responsible AI", description: "multi-agent orchestration, guardrails" },
  { id: "applied", index: "05", title: "Applied Systems & Vision", description: "computer vision, control systems, full-stack" },
];

export const projects: Project[] = [
  // 01 — Fraud & Risk (headline fraud project + market-risk explorer render above this grid)
  {
    dept: "fraud", title: "Spam & Phishing Email Detection", icon: "shield-alert", accent: "coral",
    description: "Modular multi-agent system for detecting spam and phishing emails with NLP and machine learning: text preprocessing, TF-IDF feature extraction, model training and evaluation.",
    tags: ["Python", "TF-IDF", "Multi-agent", "NLP"], githubUrl: gh("SPAM-EMAIL-DETECTION"),
  },
  // 02 — ML systems (retail explorer renders above)
  {
    dept: "mlsys", title: "Urban Transport Spark Benchmark", icon: "database", accent: "amber",
    description: "PySpark big-data analytics dashboard for urban transportation datasets: data cleaning, feature engineering, dataset-size benchmarking, partition-count analysis and interactive Streamlit visualisations.",
    tags: ["PySpark", "Python", "Streamlit", "Benchmarking"], githubUrl: gh("urban-transport-spark-benchmark"),
  },
  {
    dept: "mlsys", title: "Customer Churn & Behaviour Analysis", icon: "trending-down", accent: "teal",
    description: "Churn prediction built on an agent-based architecture — the pipeline is decomposed into specialised, cooperative agents for interpretability and modularity.",
    tags: ["Python", "Multi-agent", "Churn prediction"], githubUrl: gh("CUSTOMER-CHURN-AND-BEHAVIOUR-ANALYSIS"),
  },
  // 03 — NLP (fake-review explorer renders above)
  {
    dept: "nlp", title: "Customer Ticket Classifier", icon: "headset", accent: "blue",
    description: "NLP ticket classification with TF-IDF + Logistic Regression. Interactive Streamlit dashboard for single and batch classification with confidence scores.",
    tags: ["Python", "TF-IDF", "Logistic Regression", "Streamlit"], githubUrl: gh("CUSTOMER-TICKET-CLASSIFIER"),
  },
  {
    dept: "nlp", title: "RAG Q&A System", icon: "book-open", accent: "violet",
    description: "Upload a PDF, ask questions, get answers grounded in the document with source chunks and similarity scores shown. Built without LangChain.",
    tags: ["Python", "FAISS", "Sentence-Transformers", "Groq", "Streamlit"], githubUrl: gh("rag-document-assistant"),
    demoUrl: "https://rag-document-assistant-8zgpjczxjkycapgpftb3zm.streamlit.app/",
  },
  {
    dept: "nlp", title: "Research Paper Summariser Agent", icon: "book-open", accent: "blue",
    description: "Multi-agent system that extracts objectives, methods, results and limitations from academic papers, generating structured summaries and revision flashcards with transformer-based NLP.",
    tags: ["Python", "Multi-agent", "Transformers", "NLP"], githubUrl: gh("PROJECT-2-RESEARCH-PAPER-SUMMARISER-AGENT"),
  },
  // 04 — Agentic & responsible AI
  {
    dept: "agentic", title: "AI Code Reviewer", icon: "code", accent: "teal",
    description: "Multi-agent code review: specialist agents for logic, code quality and improvement, coordinated through a Python orchestration pipeline with structured JSON outputs.",
    tags: ["Python", "Multi-agent", "LLM", "Structured outputs"], githubUrl: gh("AI-CODE-REVIEWER"),
  },
  {
    dept: "agentic", title: "Bias Review Agent", icon: "scale", accent: "coral",
    description: "Analyses text for framing risk and bias using multi-agent LLM reasoning — structured, explainable analysis over black-box classification.",
    tags: ["Python", "Multi-agent", "NLP", "Responsible AI"], githubUrl: gh("BIAS-REVIEW-AGENT"),
  },
  {
    dept: "agentic", title: "IT Helpdesk Agent", icon: "headset", accent: "amber",
    description: "Multi-agent IT helpdesk: TF-IDF + LinearSVC ticket classification feeding Intake, Troubleshooting and Escalation agents for structured support summaries.",
    tags: ["Python", "scikit-learn", "TF-IDF", "Multi-agent"], githubUrl: gh("IT-HELPDESK-AGENT"),
  },
  {
    dept: "agentic", title: "Social Media Scheduler Agent", icon: "calendar", accent: "violet",
    description: "Multi-agent system that automates campaign management: generates captions, optimises hashtags, schedules posts and ranks campaign strategies with machine learning.",
    tags: ["Python", "Multi-agent", "ML"], githubUrl: gh("SOCIAL-MEDIA-SCHEDULAR-AGENT"),
  },
  {
    dept: "agentic", title: "AI Fitness & Diet Planner", icon: "activity", accent: "teal",
    description: "Hybrid multi-agent architecture that generates a personalised 30-day transformation plan.",
    tags: ["Python", "Multi-agent", "LLM"], githubUrl: gh("AI-FITNESS-PLANNER"),
  },
  {
    dept: "agentic", title: "AI Script Writer", icon: "pen-line", accent: "blue",
    description: "Generates structured scripts from user input by splitting the creative workflow across specialised cooperating agents instead of one monolithic generator.",
    tags: ["Python", "Multi-agent", "LLM"], githubUrl: gh("AI-SCRIPT-WRITER-"),
  },
  // 05 — Applied
  {
    dept: "applied", title: "Face-Recognition Attendance", icon: "camera", accent: "coral",
    description: "Camera-based attendance system that detects and verifies student faces in real time. Built with Python, OpenCV and face_recognition.",
    tags: ["Python", "OpenCV", "face_recognition", "Computer vision"], githubUrl: gh("ATTENDENCE-FACE-RECOGNITION-SYSTEM"),
  },
  {
    dept: "applied", title: "Fuzzy Street-Lighting Controller", icon: "zap", accent: "amber",
    description: "Automated public lighting that uses fuzzy logic to adjust streetlight intensity to environmental conditions, optimising energy usage.",
    tags: ["C++", "Fuzzy logic", "Control systems"], githubUrl: gh("FUZZY-INFERENCE-SYSTEM"),
  },
  {
    dept: "applied", title: "BUKTREE.COM", icon: "globe", accent: "teal",
    description: "Freelance full-stack web application built with Django — frontend UI, backend logic, database integration and production deployment, delivered end to end.",
    tags: ["Django", "HTML", "Full-stack"], githubUrl: gh("BUKTREE.COM"), demoUrl: "https://buktree.com/",
  },
];
