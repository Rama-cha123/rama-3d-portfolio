/**
 * Centralized personal profile, navigation, experience, and education data.
 * Edit this file to update portfolio content without modifying UI components.
 */

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  mode: string;
  period: string;
  status: "current" | "completed";
  sourceLabel: string;
  summary: string;
  responsibilities: { title: string; body: string }[];
  ecosystem?: string[];
}

export interface EducationItem {
  degree: string;
  field: string;
  school: string;
  period: string;
  score: string;
  highlights?: string[];
}

export const profile = {
  name: "B. Rama Chandra",
  shortName: "Rama Chandra",
  positioning: "Data Analytics | AI/ML Engineering | Generative AI",
  headline: "Turning Data into Insights. Building Intelligent Systems.",
  summary:
    "AI/ML engineering graduate with a foundation in data analysis, Python, SQL, machine learning, Generative AI integration and API-driven application development. Interested in transforming complex data into meaningful insights and building intelligent, reliable and explainable systems.",
  email: "bheemanapalliram@gmail.com",
  // Personal telephone number intentionally withheld from public UI pending explicit owner approval.
  phoneApprovedForPublicDisplay: false,
  location: "Guntur, Andhra Pradesh, India",
  resumeRepoUrl: "https://github.com/Rama-cha123/Resume",
  resumeRoute: "/resume",
  socials: {
    linkedin: "https://www.linkedin.com/in/b-rama-chandra-646a1b293/",
    linkedinCertifications:
      "https://www.linkedin.com/in/b-rama-chandra-646a1b293/details/certifications/",
    github: "https://github.com/Rama-cha123",
    instagram: "https://www.instagram.com/auraaniimate.ai/",
  },
  languages: [
    { name: "English", level: "Fluent" },
    { name: "Hindi", level: "Proficient" },
    { name: "Telugu", level: "Native" },
  ],
  interests: [
    "Business Intelligence & Exploratory Analytics",
    "Explainable Machine Learning (SHAP)",
    "Generative AI & RAG Architectures",
    "Telemetry & Anomaly Detection",
    "Creative AI Video Production",
  ],
  technicalDomains: [
    "Data Analytics & SQL Reporting",
    "Predictive Modeling & Time-Series",
    "Natural Language Processing",
    "Gemini API & Workflow Automation",
  ],
};

export const heroRoles = [
  "Data Analytics",
  "AI/ML Engineering",
  "Generative AI",
  "Python & SQL Development",
] as const;

export const navLinks: NavLinkItem[] = [
  { id: "top", label: "Home", href: "#top" },
  { id: "about", label: "About", href: "#about" },
  { id: "analytics", label: "Data Analytics", href: "#analytics" },
  { id: "projects", label: "AI/ML Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
  { id: "studio", label: "Creative Work", href: "#studio" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const experiences: ExperienceItem[] = [
  {
    id: "sz-ventures",
    role: "AI Engineer Intern",
    company: "SZ Ventures",
    mode: "Remote",
    period: "August 2026 – Present",
    status: "current",
    sourceLabel: "Supplied Resume & Portfolio",
    summary:
      "Building Generative AI integrations, API-driven application workflows, automation pipelines, and digital infrastructure supporting multi-venture operations.",
    responsibilities: [
      {
        title: "Generative AI integration using Gemini APIs",
        body: "Implementing LLM-powered generation and structured inference workflows using Gemini APIs.",
      },
      {
        title: "Prompt engineering",
        body: "Designing deterministic prompt templates, context framing, and retrieval-augmented generation (RAG) workflows.",
      },
      {
        title: "API-driven application workflows",
        body: "Connecting REST APIs and backend services to power reliable user-facing and internal tools.",
      },
      {
        title: "Workflow automation",
        body: "Automating repetitive operational and content pipelines across digital touchpoints.",
      },
      {
        title: "Digital infrastructure support",
        body: "Supporting web deployments, service integrations, and multi-venture engineering systems.",
      },
      {
        title: "Structured data handling",
        body: "Validating, transforming, and routing structured JSON and tabular payloads across API endpoints.",
      },
      {
        title: "Technical documentation",
        body: "Documenting API contracts, deployment procedures, and reproducible developer workflows.",
      },
      {
        title: "Maintainability and debugging",
        body: "Diagnosing integration issues, hardening edge cases, and maintaining clean codebases.",
      },
    ],
    ecosystem: ["SnapOps", "Bowl & Sip Co.", "TerraMuse", "Mirai Engineering", "SZ Manufacturing"],
  },
  {
    id: "ecx-edtech",
    role: "Data Analyst Intern",
    company: "ECX EdTech",
    mode: "Internship",
    period: "Jun 2024 – Jul 2024",
    status: "completed",
    sourceLabel: "GitHub Resume (Rama-cha123/Resume)",
    summary:
      "Designed Python-based ETL pipelines and automated data extraction workflows using Pandas and NumPy.",
    responsibilities: [
      {
        title: "Python ETL pipelines",
        body: "Designed Python-based extract, transform, and load workflows for structured datasets.",
      },
      {
        title: "Data processing automation",
        body: "Automated extraction and preprocessing routines using Pandas and NumPy.",
      },
    ],
  },
  {
    id: "remarkskill",
    role: "Machine Learning Intern",
    company: "Remarkskill (Edutech)",
    mode: "Internship",
    period: "Jun 2024 – Jul 2024",
    status: "completed",
    sourceLabel: "GitHub Resume (Rama-cha123/Resume)",
    summary:
      "Built facial and emotion detection models with DeepFace and TensorFlow using data augmentation.",
    responsibilities: [
      {
        title: "Computer vision modeling",
        body: "Built facial and emotion detection pipelines leveraging DeepFace and TensorFlow.",
      },
      {
        title: "Data augmentation",
        body: "Applied image preprocessing and augmentation strategies to strengthen model generalization.",
      },
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: "B.Tech in Artificial Intelligence and Machine Learning",
    field: "Computer Science Engineering (AI & ML)",
    school: "Acharya Nagarjuna University",
    period: "2022 – 2026",
    score: "CGPA 8.00 / 10",
    highlights: [
      "Core coursework in Machine Learning, Data Structures, Database Management Systems (SQL), Computer Vision, and NLP.",
      "Academic research and prototyping in medical imaging CNNs, file-aware NLP chatbots, and satellite anomaly detection.",
    ],
  },
  {
    degree: "Intermediate — MPC",
    field: "Mathematics, Physics & Chemistry",
    school: "Narayana Junior College",
    period: "2020 – 2022",
    score: "76%",
  },
  {
    degree: "ICSE Schooling",
    field: "Secondary Education",
    school: "Little Flower School",
    period: "2019 – 2020",
    score: "68%",
  },
];
