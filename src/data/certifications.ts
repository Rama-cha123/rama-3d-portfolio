/**
 * Centralized Certification Vault data.
 * Missing metadata fields (credentialId, issueDate, verificationUrl, certificateImage,
 * certificatePdf) are intentionally left undefined and hidden gracefully by the UI.
 */

export type CertificationCategory =
  "Data Analytics" | "Artificial Intelligence" | "Cloud Computing" | "Machine Learning";

export type VerificationStatus =
  "Resume-Verified" | "GitHub-Portfolio-Listed" | "Credential Link Pending";

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate?: string;
  expiryDate?: string;
  credentialId?: string;
  verificationUrl?: string;
  certificateImage?: string;
  certificatePdf?: string;
  category: CertificationCategory;
  skills: string[];
  source: string;
  verificationStatus: VerificationStatus;
  featured?: boolean;
  /** Distinguish virtual job simulations from employment. */
  isSimulation?: boolean;
  notes?: string;
}

export const certificationCategories: ("All" | CertificationCategory)[] = [
  "All",
  "Data Analytics",
  "Artificial Intelligence",
  "Cloud Computing",
  "Machine Learning",
];

export const certifications: CertificationItem[] = [
  {
    id: "deloitte-data-analytics-sim",
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte (via Forage)",
    category: "Data Analytics",
    skills: ["Data Analysis", "Forensic Data Review", "Structured Reporting", "Business Insights"],
    source: "Supplied Resume",
    verificationStatus: "Resume-Verified",
    featured: true,
    isSimulation: true,
    notes:
      "Practical virtual job simulation focused on data analysis and business reporting tasks. Listed strictly as a simulation credential, not employment.",
  },
  {
    id: "google-cloud-hack2skill-genai",
    title: "Gen AI Academy",
    issuer: "Google Cloud and Hack2skill",
    category: "Artificial Intelligence",
    skills: ["Generative AI", "Gemini APIs", "Prompt Engineering", "Vertex AI"],
    source: "Supplied Resume & Portfolio",
    verificationStatus: "Resume-Verified",
    featured: true,
  },
  {
    id: "google-cloud-skills-boost-genai",
    title: "Generative AI Learning Badges",
    issuer: "Google Cloud Skills Boost",
    category: "Cloud Computing",
    skills: ["Google Cloud", "Generative AI", "LLM Fundamentals", "Responsible AI"],
    source: "Supplied Resume",
    verificationStatus: "Resume-Verified",
  },
  {
    id: "nptel-cv-image-processing",
    title: "Computer Vision and Image Processing: Fundamentals and Applications",
    issuer: "NPTEL",
    category: "Machine Learning",
    skills: ["Computer Vision", "Image Processing", "Feature Extraction", "Deep Learning"],
    source: "Supplied Resume",
    verificationStatus: "Resume-Verified",
  },
  {
    id: "ibm-prompt-engineering",
    title: "Prompt Engineering Certification",
    issuer: "IBM SkillsBuild",
    category: "Artificial Intelligence",
    skills: ["Prompt Engineering", "LLM Interaction", "Structured Outputs"],
    source: "GitHub Resume & Existing Portfolio",
    verificationStatus: "GitHub-Portfolio-Listed",
  },
  {
    id: "isro-ml-fundamentals",
    title: "Machine Learning Fundamentals",
    issuer: "ISRO (IIRS)",
    category: "Machine Learning",
    skills: ["Machine Learning", "Supervised Learning", "Model Evaluation"],
    source: "GitHub Resume (Rama-cha123/Resume)",
    verificationStatus: "GitHub-Portfolio-Listed",
  },
  {
    id: "isro-dl-fundamentals",
    title: "Deep Learning Fundamentals",
    issuer: "ISRO (IIRS)",
    category: "Machine Learning",
    skills: ["Deep Learning", "Neural Networks", "CNNs"],
    source: "GitHub Resume (Rama-cha123/Resume)",
    verificationStatus: "GitHub-Portfolio-Listed",
  },
  {
    id: "coursera-python-dev",
    title: "Python Development Certified Professional",
    issuer: "Coursera",
    category: "Data Analytics",
    skills: ["Python", "Data Structures", "Scripting"],
    source: "GitHub Resume (Rama-cha123/Resume)",
    verificationStatus: "GitHub-Portfolio-Listed",
  },
  {
    id: "powerbi-sql-analysis",
    title: "Power BI & SQL for Data Analysis",
    issuer: "Data Analysis Specialization",
    category: "Data Analytics",
    skills: ["SQL", "Data Modeling", "Reporting"],
    source: "GitHub Resume (Rama-cha123/Resume)",
    verificationStatus: "GitHub-Portfolio-Listed",
  },
];
