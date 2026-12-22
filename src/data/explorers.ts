// Numbers copied from each repo's README / results files. Nothing here is estimated.
import type { Accent } from "./projects";

export interface Row { label: string; value: number; display?: string; hl?: boolean }
export interface Tab {
  key: string; label: string; unit?: string; better: string;
  ref?: { label: string; value: number };
  rows: Row[]; insight: string;
}
export interface Explorer {
  id: string; tab: string; demoUrl?: string; eyebrow: string; title: string; summary: string;
  githubUrl: string; accent: Accent; tags: string[];
  tabs: Tab[]; how: string[]; limits: string[];
}

export const explorers: Explorer[] = [
  {
    id: "agent", tab: "Filings Agent", accent: "blue",
    eyebrow: "Agentic RAG · financial-filings-agent",
    title: "Financial Filings Analyst Agent",
    summary:
      "An agent that answers questions over six FY2025 bank annual reports (2,267 pages) with page-level citations, using search, calculator and SEC EDGAR tools. Exporting a report waits for human approval. Evaluated on 66 hand-checked questions.",
    githubUrl: "https://github.com/Varungupta2003/financial-filings-agent",
    tags: ["Python", "LangChain", "FAISS + BM25", "FastAPI", "Streamlit", "LoRA (PEFT)", "Docker"],
    tabs: [
      {
        key: "hit5", label: "Retrieval hit@5", better: "higher is better",
        rows: [
          { label: "Hybrid RRF", value: 0.71, display: "0.71", hl: true },
          { label: "Dense + instr", value: 0.55, display: "0.55" },
          { label: "Dense only", value: 0.53, display: "0.53" },
        ],
        insight: "Bank reports repeat terms like 'CET1' on dozens of pages; adding BM25 exact-term matching to dense embeddings is what closed the gap.",
      },
      {
        key: "hit10", label: "Retrieval hit@10", better: "higher is better",
        rows: [
          { label: "Hybrid RRF", value: 0.86, display: "0.86", hl: true },
          { label: "Dense + instr", value: 0.7, display: "0.70" },
          { label: "Dense only", value: 0.65, display: "0.65" },
        ],
        insight: "Hybrid retrieval finds a gold page in the top 10 for 86% of questions.",
      },
      {
        key: "cite", label: "Cites a page", better: "share of answers with a valid citation",
        rows: [
          { label: "Qwen + LoRA", value: 0.97, display: "0.97", hl: true },
          { label: "Qwen base", value: 0.05, display: "0.05" },
        ],
        insight: "LoRA fine-tuning taught the output contract: cited answers went from 5% to 97%.",
      },
      {
        key: "num", label: "Numeric accuracy", better: "higher is better",
        rows: [
          { label: "Qwen base", value: 0.67, display: "0.67", hl: true },
          { label: "Qwen + LoRA", value: 0.59, display: "0.59" },
        ],
        insight: "The same fine-tune lowered numeric accuracy: its training answers held single facts, while most evaluation questions need several figures.",
      },
    ],
    how: [
      "PDFs are cleaned and split into 220-word chunks that never cross a page, so each citation points to one page.",
      "FAISS (cosine) and BM25 results are fused with reciprocal-rank fusion.",
      "A LangChain agent calls document search, a safe calculator and SEC XBRL lookup, with human-in-the-loop approval for export.",
      "Served by FastAPI with a Streamlit UI; 31 tests run with no model downloads or API keys.",
    ],
    limits: [
      "Retrieval misses 29% of questions at k=5.",
      "Tables are flattened to text, so a model can pair a number with the wrong year.",
      "GPT-4o-mini comparison and faithfulness scores are still pending.",
    ],
  },
  {
    id: "stress", tab: "Bank Stress Test", accent: "coral",
    eyebrow: "Risk modelling · uk-bank-stress-test",
    title: "UK Bank Stress Test — 2025 Bank of England scenario",
    summary:
      "How would the CET1 capital ratios of Barclays, HSBC, Lloyds and NatWest change under the Bank of England's 2025 stress scenario? A simple, transparent model on public data — an illustration, not a forecast.",
    githubUrl: "https://github.com/Varungupta2003/uk-bank-stress-test",
    demoUrl: "https://uk-bank-stress-test.streamlit.app",
    tags: ["Python", "Streamlit", "Scenario analysis", "Credit risk", "pytest"],
    tabs: [
      {
        key: "fall", label: "CET1 fall", better: "percentage points, central case",
        rows: [
          { label: "Barclays", value: 1.56, display: "1.56 pts", hl: true },
          { label: "Lloyds", value: 1.52, display: "1.52 pts", hl: true },
          { label: "HSBC", value: 1.46, display: "1.46 pts", hl: true },
          { label: "NatWest", value: 1.33, display: "1.33 pts", hl: true },
        ],
        insight: "Each ratio falls by 1.3 to 1.6 points and none drops below 12.4%. The gaps between banks are too small to rank them with confidence.",
      },
      {
        key: "boe", label: "vs Bank of England", better: "CET1 fall in percentage points",
        rows: [
          { label: "Barclays", value: 1.56, display: "mine 1.56", hl: true },
          { label: "↳ BoE", value: 4.7, display: "4.70" },
          { label: "HSBC", value: 1.46, display: "mine 1.46", hl: true },
          { label: "↳ BoE", value: 4.1, display: "4.10" },
          { label: "Lloyds", value: 1.52, display: "mine 1.52", hl: true },
          { label: "↳ BoE", value: 4.0, display: "4.00" },
          { label: "NatWest", value: 1.33, display: "mine 1.33", hl: true },
          { label: "↳ BoE", value: 2.5, display: "2.50" },
        ],
        insight: "My model understates the fall: it spreads losses over time and leaves out trading and misconduct losses. Assumptions were fixed before opening the Bank's results.",
      },
      {
        key: "high", label: "All-high assumptions", better: "CET1 fall in percentage points",
        rows: [
          { label: "Lloyds", value: 5.59, display: "5.59 pts", hl: true },
          { label: "NatWest", value: 5.13, display: "5.13 pts" },
          { label: "Barclays", value: 4.43, display: "4.43 pts" },
          { label: "HSBC", value: 3.24, display: "3.24 pts" },
        ],
        insight: "The range is wide, and which bank looks weakest changes with the assumptions.",
      },
    ],
    how: [
      "Loss rate = normal rate + sensitivity × rise in unemployment + sensitivity × fall in house prices (mortgages only).",
      "Capital rolls forward five years: reduced profit, minus credit losses, tax, coupons and dividends.",
      "CET1 ratio = capital ÷ risk-weighted assets, with RWA raised 15% in the central case.",
      "Every bank figure is logged with its document, page and date.",
    ],
    limits: [
      "No trading losses, misconduct costs or management actions.",
      "Loss sensitivities rest mainly on one crisis, and some are judgement calls.",
      "The scenario was designed for end-2024 balance sheets and is applied to end-2025.",
    ],
  },
  {
    id: "risk", tab: "Market Risk", accent: "amber",
    eyebrow: "Interactive results · market-risk-engine",
    title: "Market Risk Engine — 1-day 99% VaR & Expected Shortfall",
    summary:
      "Equal-weight portfolio of 10 liquid assets (2,234 daily returns, 2018–2026). Three classical VaR methods and three volatility models backtested out of sample on a rolling 500-day window — then judged with Kupiec and Christoffersen tests, not eyeballed.",
    githubUrl: "https://github.com/Varungupta2003/market-risk-engine",
    tags: ["Python", "GARCH", "LightGBM", "Backtesting", "VaR / ES"],
    tabs: [
      {
        key: "breaches", label: "Backtest breaches", better: "closest to the expected count is best",
        ref: { label: "expected 16.7", value: 16.68 },
        rows: [
          { label: "Historical", value: 14, display: "14 · p=0.498", hl: true },
          { label: "Monte Carlo", value: 25, display: "25 · p=0.057" },
          { label: "Parametric", value: 26, display: "26 · p=0.034" },
          { label: "GARCH(1,1)", value: 31, display: "31 · p=0.0016" },
          { label: "HAR-OLS", value: 31, display: "31 · p=0.0016" },
          { label: "LightGBM", value: 46, display: "46 · p<0.0001" },
        ],
        insight:
          "1,668 days at 99% should breach ~16.7 times. Historical simulation is the only method consistent with that (Kupiec p = 0.498). The normal-tail methods under-cover, and LightGBM under-covers the most.",
      },
      {
        key: "qlike", label: "Vol-forecast QLIKE", better: "lower is better",
        rows: [
          { label: "GARCH(1,1)", value: 0.633, display: "0.633", hl: true },
          { label: "LightGBM", value: 0.753, display: "0.753" },
          { label: "HAR-OLS", value: 1.518, display: "1.518" },
        ],
        insight:
          "GARCH gives the best volatility forecast. LightGBM beats the HAR-OLS baseline (0.753 vs 1.518) but not GARCH — on this data, gradient boosting did not improve on GARCH(1,1).",
      },
      {
        key: "var", label: "Full-sample 99% VaR", unit: "%", better: "full 2,234-day sample",
        rows: [
          { label: "Historical", value: 2.76, display: "2.76%", hl: true },
          { label: "Monte Carlo", value: 2.34, display: "2.34%" },
          { label: "Parametric", value: 2.26, display: "2.26%" },
        ],
        insight:
          "The empirical loss tail is fatter than a normal distribution allows, so the normal methods understate the 99% loss.",
      },
      {
        key: "es", label: "Full-sample 99% ES", unit: "%", better: "full 2,234-day sample",
        rows: [
          { label: "Historical", value: 4.21, display: "4.21%", hl: true },
          { label: "Monte Carlo", value: 2.66, display: "2.66%" },
          { label: "Parametric", value: 2.6, display: "2.60%" },
        ],
        insight:
          "Historical ES is 1.52× historical VaR; the normal methods put ES only 14–15% above VaR. That gap is the fat tail.",
      },
    ],
    how: [
      "Forecast for day t uses only returns t−500 … t−1 (rolling window).",
      "Historical, parametric (normal) and Monte Carlo (10,000 draws, seed 42) VaR/ES.",
      "GARCH(1,1) and a LightGBM volatility model refit every 20 days, plus a HAR-OLS baseline.",
      "Kupiec POF, Christoffersen independence and conditional-coverage tests on breaches.",
      "42 tests, including a no-look-ahead check that shuffles post-cutoff data and asserts earlier forecasts do not change.",
    ],
    limits: [
      "One portfolio, one sample — not a general ranking of methods; with ~17 expected breaches the χ² tests have low power.",
      "Volatility-model VaR assumes zero-mean normal returns; Student-t GARCH was not tried.",
      "Tickers were picked in 2026, so selection and survivorship bias are present.",
    ],
  },
  {
    id: "retail", tab: "Demand Forecast", accent: "teal",
    eyebrow: "Interactive results · retail-demand-forecast",
    title: "Retail Demand Forecast — Postgres to API to dashboard",
    summary:
      "Weekly unit forecasts (1–8 weeks ahead) for 1,000 store-item series from Walmart's M5 data. SQL builds the features, one global LightGBM model is validated with rolling-origin folds against a seasonal-naive baseline, and results are served through FastAPI and Streamlit.",
    githubUrl: "https://github.com/Varungupta2003/retail-demand-forecast",
    tags: ["PostgreSQL", "SQL", "LightGBM", "FastAPI", "Streamlit", "Docker", "GitHub Actions"],
    tabs: [
      {
        key: "wape", label: "Overall WAPE", better: "lower is better",
        rows: [
          { label: "LightGBM", value: 0.344, display: "0.344", hl: true },
          { label: "Seasonal naive", value: 0.527, display: "0.527" },
        ],
        insight:
          "LightGBM mis-forecasts 35% fewer units than 'same week last year' (0.527 → 0.344), and wins on WAPE in all 3 rolling folds.",
      },
      {
        key: "h1", label: "1 week ahead", better: "WAPE, lower is better",
        rows: [
          { label: "LightGBM", value: 0.28, display: "0.280", hl: true },
          { label: "Seasonal naive", value: 0.554, display: "0.554" },
        ],
        insight: "The gain is largest at short horizons — the window that matters for replenishment orders.",
      },
      {
        key: "h8", label: "8 weeks ahead", better: "WAPE, lower is better",
        rows: [
          { label: "LightGBM", value: 0.363, display: "0.363", hl: true },
          { label: "Seasonal naive", value: 0.523, display: "0.523" },
        ],
        insight: "The advantage narrows as the horizon grows but holds at 8 weeks.",
      },
      {
        key: "mape", label: "Overall MAPE", better: "lower is better",
        rows: [
          { label: "LightGBM", value: 0.85, display: "0.850", hl: true },
          { label: "Seasonal naive", value: 1.024, display: "1.024" },
        ],
        insight:
          "MAPE is dominated by low-volume weeks (forecasting 3 units when 1 sold is a 200% error), which is why WAPE is the main metric here.",
      },
    ],
    how: [
      "Raw M5 CSVs load into Postgres; SQL builds weekly sales, lags, rolling means, price and calendar features.",
      "Every feature is computed 'as of' the forecast origin week — no leakage from the target week.",
      "One global LightGBM (tweedie loss) with horizon as an input, so predictions are never fed back in.",
      "Rolling-origin CV: 3 folds × 8 weeks across all 1,000 series; full pipeline ran in ~75 s on a laptop CPU.",
      "FastAPI serves /forecast; a Streamlit dashboard sits on top. Docker, compose and CI included.",
    ],
    limits: [
      "Single global model with fixed hyper-parameters — no tuning, no prediction intervals.",
      "Sample is the 100 best-selling FOODS_3 items across 10 stores, not the full catalogue.",
      "Business-impact notes are directional: margins and lead times are not in the dataset.",
    ],
  },
  {
    id: "review", tab: "Fake Reviews", accent: "violet",
    eyebrow: "Interactive results · fake-review-detection",
    title: "Fake Review Detection — Stylometry vs BERT vs Hybrid",
    summary:
      "Three models on the same held-out split (240 hotel reviews, Ott et al. corpus): a stylometric logistic-regression baseline, fine-tuned bert-base-uncased, and a hybrid that fuses the BERT [CLS] embedding with stylometric features. Compared with McNemar's test and explained with SHAP.",
    githubUrl: "https://github.com/Varungupta2003/fake-review-detection",
    tags: ["Python", "BERT", "spaCy", "SHAP", "McNemar", "scikit-learn"],
    tabs: [
      {
        key: "acc", label: "Accuracy", better: "higher is better",
        rows: [
          { label: "Hybrid", value: 0.9, display: "0.900", hl: true },
          { label: "BERT", value: 0.867, display: "0.867" },
          { label: "Stylometric", value: 0.767, display: "0.767" },
        ],
        insight:
          "Both neural models beat the stylometric baseline significantly (McNemar p = 0.0003 and <0.0001). The hybrid's edge over plain BERT is not significant (p = 0.153).",
      },
      {
        key: "f1", label: "F1", better: "higher is better",
        rows: [
          { label: "Hybrid", value: 0.897, display: "0.897", hl: true },
          { label: "BERT", value: 0.876, display: "0.876" },
          { label: "Stylometric", value: 0.788, display: "0.788" },
        ],
        insight: "Hybrid and BERT are close on F1; the stylometric baseline trails by ~9–11 points.",
      },
      {
        key: "pr", label: "PR-AUC", better: "higher is better",
        rows: [
          { label: "Hybrid", value: 0.97, display: "0.970", hl: true },
          { label: "BERT", value: 0.965, display: "0.965" },
          { label: "Stylometric", value: 0.8, display: "0.800" },
        ],
        insight: "Ranking quality (PR-AUC) is nearly identical for BERT and the hybrid.",
      },
      {
        key: "rec", label: "Recall", better: "higher is better",
        rows: [
          { label: "BERT", value: 0.942, display: "0.942", hl: true },
          { label: "Hybrid", value: 0.875, display: "0.875" },
          { label: "Stylometric", value: 0.867, display: "0.867" },
        ],
        insight: "BERT catches the most fakes; the hybrid trades some recall for higher precision (0.921).",
      },
    ],
    how: [
      "Stylometric baseline: readability, lexical and POS features (textstat + spaCy) into logistic regression.",
      "BERT: bert-base-uncased fine-tuned for binary classification.",
      "Hybrid: 768-d [CLS] embedding concatenated with stylometric features, fed to an MLP (early fusion).",
      "Stratified 70/15/15 split (seed 42); McNemar tests on paired predictions; SHAP on the stylometric model.",
    ],
    limits: [
      "Test set is small (240 reviews, roughly ±4 points on each accuracy figure); single dataset, split and seed.",
      "Deceptive reviews were written by paid crowd workers — high scores do not prove real-world fake-review detection.",
      "The hybrid's prediction file was not kept, so its McNemar comparisons cannot be re-run from the repo.",
    ],
  },
];
