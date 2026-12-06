/**
 * Technical skills organized by discipline.
 * Note: Intentionally avoids fabricated proficiency percentages or arbitrary ratings.
 */

export interface SkillGroup {
  id: string;
  name: string;
  accent: "cyan" | "violet";
  description: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "data-analytics",
    name: "Data Analytics",
    accent: "cyan",
    description:
      "Data extraction, cleaning, validation, SQL querying, anomaly concepts, and executive reporting.",
    skills: [
      "Python",
      "SQL",
      "Pandas",
      "NumPy",
      "Data Processing",
      "Data Validation",
      "Structured Reporting",
      "Anomaly Detection Concepts",
      "Model Evaluation",
    ],
  },
  {
    id: "artificial-intelligence",
    name: "Artificial Intelligence",
    accent: "violet",
    description:
      "Supervised/unsupervised ML, NLP pipelines, Generative AI, retrieval workflows, and explainability.",
    skills: [
      "Machine Learning",
      "NLP",
      "Generative AI",
      "Gemini APIs",
      "LLM Integration",
      "Prompt Engineering",
      "RAG Fundamentals",
      "SHAP Explainability",
    ],
  },
  {
    id: "application-engineering",
    name: "Application Engineering",
    accent: "cyan",
    description:
      "API-driven web backends, interactive analytical apps, version control, and production debugging.",
    skills: ["JavaScript", "Flask", "Streamlit", "REST APIs", "Git", "GitHub", "Debugging"],
  },
  {
    id: "cloud",
    name: "Cloud",
    accent: "violet",
    description: "Cloud AI services, managed model ecosystems, and open model hubs.",
    skills: ["Google Cloud", "Vertex AI", "Hugging Face"],
  },
  {
    id: "security-fundamentals",
    name: "Security Fundamentals",
    accent: "cyan",
    description:
      "Foundational practices for secure web APIs, network telemetry, log inspection, and data stewardship.",
    skills: [
      "Web Security",
      "Networking Fundamentals",
      "Log Analysis Fundamentals",
      "Data Protection Awareness",
      "Compliance Fundamentals",
    ],
  },
];
