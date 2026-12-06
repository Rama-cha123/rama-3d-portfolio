/**
 * Expandable Data Analytics Case Study templates.
 * Clearly distinguishes portfolio demonstrations, in-development telemetry work,
 * and planned templates so no unverified findings are presented as production results.
 */

export type CaseStudyStatus = "Portfolio Demonstration" | "In Development" | "Planned Template";

export interface CaseStudy {
  id: string;
  title: string;
  domain: string;
  status: CaseStudyStatus;
  businessProblem: string;
  datasetSource: string;
  dataCleaningProcess: string[];
  analyticalQuestions: string[];
  methodologyLanguage: "SQL" | "Python";
  methodologyCode: string;
  previewChartTitle: string;
  previewData: { label: string; value: number; secondary?: number }[];
  keyInsights: string[];
  recommendations: string[];
  limitations: string[];
  sourceCodeUrl?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "ecommerce-sales",
    title: "E-Commerce Sales & Revenue Cohort Analytics",
    domain: "Commercial & Revenue BI",
    status: "Portfolio Demonstration",
    businessProblem:
      "Identify revenue concentration across product categories, regional order velocity, and repeat account behavior to inform quarterly inventory and GTM focus.",
    datasetSource: "Synthetic B2B/E-Commerce Transactional Schema (Portfolio Demo Dataset)",
    dataCleaningProcess: [
      "Standardize ISO order dates (`YYYY-MM-DD`) and derive `YYYY-MM` reporting cohorts.",
      "Verify primary-key uniqueness on `orderId` and enforce non-negative quantity/revenue invariants.",
      "Validate foreign-key joins between `orders`, `customers`, and `products` before aggregation.",
    ],
    analyticalQuestions: [
      "Which product categories drive the highest revenue share versus order volume?",
      "How does regional revenue shift across H1 vs H2 quarters?",
      "Which customer segments generate the highest average order value (AOV)?",
    ],
    methodologyLanguage: "SQL",
    methodologyCode: `WITH regional_category AS (
  SELECT
    o.region,
    o.category,
    COUNT(*) AS orders,
    SUM(o.revenue) AS total_revenue
  FROM orders o
  GROUP BY o.region, o.category
)
SELECT
  region,
  category,
  total_revenue,
  RANK() OVER (PARTITION BY region ORDER BY total_revenue DESC) AS rank_in_region
FROM regional_category;`,
    previewChartTitle: "Quarterly Revenue Velocity (Demo Dataset, $K)",
    previewData: [
      { label: "Q1", value: 78.5 },
      { label: "Q2", value: 94.2 },
      { label: "Q3", value: 112.8 },
      { label: "Q4", value: 148.6 },
    ],
    keyInsights: [
      "Demonstration finding: Cloud AI Services & Analytics Suites account for the largest share of repeat order revenue in H2.",
      "Enterprise accounts show higher multi-unit order quantities than Startup cohorts in this synthetic sample.",
    ],
    recommendations: [
      "Prioritize automated renewal alerts for high-AOV Enterprise accounts 45 days before term end.",
      "Bundle Data Pipelines with Analytics Suites for Mid-Market expansion cohorts.",
    ],
    limitations: [
      "Built on a synthetic 48-order demonstration dataset; metrics illustrate analytical methodology rather than live company financials.",
    ],
  },
  {
    id: "customer-churn",
    title: "Customer Churn & Retention Risk Modeling",
    domain: "Customer Lifecycle Analytics",
    status: "Portfolio Demonstration",
    businessProblem:
      "Surface early behavioral signals of subscription churn—such as declining API usage, support friction, and billing tenure—before renewal windows close.",
    datasetSource: "Public Telco / SaaS Retention Schema Structure (Conceptual Demo)",
    dataCleaningProcess: [
      "Impute or flag missing `TotalCharges` on zero-tenure cohorts rather than silently dropping records.",
      "One-hot encode contract terms (`Month-to-month`, `Annual`, `Two-year`) and normalize usage ratios.",
      "Check class imbalance prior to precision-recall evaluation.",
    ],
    analyticalQuestions: [
      "What tenure window exhibits the sharpest drop-off in retention?",
      "How strongly do month-to-month contracts correlate with churn risk versus annual commitments?",
      "Which feature attributions explain high-risk scores to customer success teams?",
    ],
    methodologyLanguage: "Python",
    methodologyCode: `import pandas as pd

# Cohort retention rollup & early-risk feature framing
cohort_summary = (
    df.assign(tenure_band=pd.cut(df["tenure_months"], [0, 3, 12, 24, 72]))
      .groupby(["contract_type", "tenure_band"], observed=True)["churned"]
      .agg(customers="count", churn_rate="mean")
      .reset_index()
)`,
    previewChartTitle: "Illustrative Churn Risk by Tenure Band (%)",
    previewData: [
      { label: "0–3m", value: 38 },
      { label: "4–12m", value: 24 },
      { label: "13–24m", value: 14 },
      { label: "24m+", value: 7 },
    ],
    keyInsights: [
      "Framework observation: Early-tenure accounts (0–3 months) on flexible billing consistently carry the highest retention sensitivity.",
      "Pairing logistic/tree risk scores with SHAP explanations makes interventions actionable for non-technical teams.",
    ],
    recommendations: [
      "Instrument day-14 and day-45 onboarding health checks for new month-to-month customers.",
      "Track feature adoption milestones alongside billing metrics rather than relying on lagging revenue alone.",
    ],
    limitations: [
      "Template demonstration designed for retention analysis; no proprietary company churn dataset is published here.",
    ],
  },
  {
    id: "hr-analytics",
    title: "HR Workforce & Compensation Analytics",
    domain: "People Operations & Attrition",
    status: "Planned Template",
    businessProblem:
      "Examine compensation distributions across roles, tenure, and departments while identifying potential attrition pressure points.",
    datasetSource:
      "Planned: Public HR Attrition Benchmark + Regression Concepts (cf. Employee_Salary_Prediction-)",
    dataCleaningProcess: [
      "Audit occupation labels for inconsistent casing and encode categorical titles cleanly.",
      "Verify age and tenure bounds and inspect salary outliers via interquartile range (IQR).",
      "Separate sensitive personal identifiers before exploratory reporting.",
    ],
    analyticalQuestions: [
      "How do median compensation bands scale across experience brackets and job roles?",
      "Which operational factors (overtime, commute, role stagnation) show the highest variance?",
    ],
    methodologyLanguage: "Python",
    methodologyCode: `# Planned feature pipeline building on Employee_Salary_Prediction-
features = ["age", "occupation_encoded", "experience_years"]
summary = df.groupby("occupation")["salary"].agg(["count", "median", "mean", "std"])`,
    previewChartTitle: "Template Compensation Band Index (Planned)",
    previewData: [
      { label: "Junior", value: 42 },
      { label: "Mid", value: 68 },
      { label: "Senior", value: 96 },
      { label: "Lead", value: 118 },
    ],
    keyInsights: [
      "Planned case study extending the verified scikit-learn regression app in GitHub (`Employee_Salary_Prediction-`) into a broader workforce BI template.",
    ],
    recommendations: [
      "Complete exploratory notebook with documented evaluation metrics (MAE, RMSE, R²) before marking as completed.",
    ],
    limitations: [
      "Currently a planned case study template; full attrition cross-tabulation has not yet been executed on a benchmark dataset.",
    ],
    sourceCodeUrl: "https://github.com/Rama-cha123/Employee_Salary_Prediction-",
  },
  {
    id: "satellite-telemetry",
    title: "Satellite Telemetry & Anomaly Analytics",
    domain: "Aerospace Time-Series & Health Monitoring",
    status: "In Development",
    businessProblem:
      "Detect subtle multivariate drift in orbital subsystem telemetry (power bus voltage, thermal gradients, attitude gyro) prior to mission-critical faults.",
    datasetSource:
      "In Development: Conceptual Spacecraft Subsystem Telemetry Schema (Companion to SmartSat Guardian)",
    dataCleaningProcess: [
      "Resample irregular downlink timestamps onto uniform 60-second time grids.",
      "Handle orbital eclipse transitions separately from true sensor dropouts.",
      "Normalize continuous channels per orbital phase using sliding window statistics.",
    ],
    analyticalQuestions: [
      "How do thermal cycling and eclipse windows affect baseline battery bus voltage?",
      "Which telemetry channels contribute most to reconstruction error during simulated drift?",
    ],
    methodologyLanguage: "Python",
    methodologyCode: `# Conceptual rolling z-score & LSTM reconstruction residual check
residuals = np.abs(x_window - autoencoder.predict(x_window))
channel_error = residuals.mean(axis=1)
anomaly_flag = channel_error > threshold_99th`,
    previewChartTitle: "Conceptual Bus Voltage & Residual Envelope",
    previewData: [
      { label: "T-05", value: 28.4, secondary: 0.12 },
      { label: "T-04", value: 28.2, secondary: 0.15 },
      { label: "T-03", value: 27.9, secondary: 0.22 },
      { label: "T-02", value: 26.8, secondary: 0.68 },
      { label: "T-01", value: 26.5, secondary: 0.84 },
    ],
    keyInsights: [
      "Companion analytical architecture for SmartSat Guardian: separating eclipse seasonality from genuine subsystem degradation reduces false alarms.",
    ],
    recommendations: [
      "Pair Transformer multi-step forecasting with SHAP feature attribution so ground operators can audit why an alert fired.",
    ],
    limitations: [
      "In development — synthetic conceptual telemetry preview shown here; no unverified orbital flight metrics are claimed.",
    ],
  },
];
