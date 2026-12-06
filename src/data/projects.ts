/**
 * AI/ML Engineering & Applied Systems Projects.
 * Preserves factual project status, verified repositories, and avoids fabricated metrics.
 */

export type ProjectStatus =
  | "In Development / Architecture & Prototype"
  | "Completed"
  | "Active Internship"
  | "Experimental Research";

export interface ProjectArchitectureStep {
  label: string;
  detail: string;
}

export interface ProjectItem {
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  category: "AI/ML Systems" | "NLP & Document AI" | "Generative AI & Infra" | "Computer Vision";
  status: ProjectStatus;
  summary: string;
  problem: string;
  methodology: string[];
  architecture: ProjectArchitectureStep[];
  techStack: string[];
  repoUrl?: string;
  liveUrl?: string;
  verifiedNotes: string;
  featured: boolean;
  visualType: "smartsat" | "nlp-pipeline" | "sz-infra" | "standard";
}

export const projects: ProjectItem[] = [
  {
    slug: "smartsat-guardian",
    code: "AI—01",
    title: "SmartSat Guardian — AI-Based Satellite Health Monitoring",
    subtitle: "LSTM Autoencoder · Transformer Forecasting · SHAP Explainability",
    category: "AI/ML Systems",
    status: "In Development / Architecture & Prototype",
    summary:
      "An explainable spacecraft telemetry health monitoring architecture combining LSTM autoencoders for anomaly detection, Transformer time-series forecasting, SHAP feature attribution, and a Streamlit operator console.",
    problem:
      "Satellite subsystems generate high-frequency multivariate telemetry (power bus voltage, solar array thermal load, reaction-wheel gyro drift, S-band SNR). Static threshold rules miss subtle coupled degradation and overwhelm operators with false positives during orbital eclipses.",
    methodology: [
      "LSTM Autoencoder learns normal multivariate temporal sequences and flags anomalies via reconstruction error spikes.",
      "Transformer encoder forecasts short-horizon subsystem trajectories to anticipate threshold breaches before faults cascade.",
      "SHAP (SHapley Additive exPlanations) attributes anomaly scores back to individual telemetry channels for operator trust.",
      "Streamlit monitoring dashboard surfaces live-style telemetry curves, residual envelopes, and explainability breakdowns.",
    ],
    architecture: [
      {
        label: "Telemetry Ingestion",
        detail: "Power, thermal, attitude & RF channels resampled to uniform time windows",
      },
      {
        label: "LSTM Autoencoder",
        detail: "Sequence encoding/decoding to compute per-channel reconstruction error",
      },
      {
        label: "Transformer Forecaster",
        detail: "Multi-horizon attention model predicting upcoming subsystem drift",
      },
      {
        label: "SHAP Attribution",
        detail: "Feature contribution ranking explaining which sensor triggered an alert",
      },
      {
        label: "Streamlit Console",
        detail: "Interactive health overview, anomaly timeline, and diagnostic drill-down",
      },
    ],
    techStack: [
      "Python",
      "LSTM Autoencoder",
      "Transformer Forecasting",
      "SHAP Explainability",
      "Streamlit",
      "Pandas",
      "NumPy",
    ],
    verifiedNotes:
      "Documented architecture & conceptual prototype. Telemetry plots in this portfolio illustrate the monitoring workflow conceptually without claiming unverified flight metrics.",
    featured: true,
    visualType: "smartsat",
  },
  {
    slug: "nlp-chatbot-file-parsing",
    code: "AI—02",
    title: "NLP Chatbot with File Parsing",
    subtitle: "Document Extraction · spaCy · NLTK · TF-IDF · Streamlit",
    category: "NLP & Document AI",
    status: "Completed",
    summary:
      "A Python-based document question-answering system that parses uploaded PDFs and text files, chunks and vectorizes content with spaCy, NLTK, and TF-IDF, and returns grounded answers inside a real-time Streamlit interface.",
    problem:
      "Manual searching across dense PDF reports and technical notes slows down information retrieval and introduces missed context when answering specific natural language questions.",
    methodology: [
      "PDF & file text extraction pipeline cleans raw document text and splits it into searchable semantic chunks.",
      "NLP preprocessing using spaCy and NLTK performs tokenization, stop-word filtering, and lemmatization.",
      "TF-IDF vectorization + cosine similarity ranks the most relevant document passages for each user query.",
      "Modular Streamlit interface lets users upload documents and inspect matched answers interactively.",
    ],
    architecture: [
      { label: "Document Upload", detail: "User supplies PDF or text file via Streamlit UI" },
      {
        label: "Text Extraction",
        detail: "Raw text extraction, whitespace normalization, and sentence chunking",
      },
      {
        label: "NLP Preprocessing",
        detail: "spaCy & NLTK tokenization, stop-word removal, lemmatization",
      },
      {
        label: "TF-IDF Vectorization",
        detail: "Sparse term-frequency inverse-document-frequency matrix indexing",
      },
      {
        label: "Similarity Retrieval",
        detail: "Cosine similarity matching returns highest-scoring passages",
      },
    ],
    techStack: ["Python", "spaCy", "NLTK", "TF-IDF", "Scikit-learn", "Streamlit", "PDF Parsing"],
    repoUrl: "https://github.com/Rama-cha123/FILE-ACCESSING-BOT",
    verifiedNotes:
      "Verified public repository (`Rama-cha123/FILE-ACCESSING-BOT` — PDF Query System & file_accessing_bot.ipynb).",
    featured: true,
    visualType: "nlp-pipeline",
  },
  {
    slug: "sz-ventures-ai-infrastructure",
    code: "AI—03",
    title: "SZ Ventures AI & Digital Infrastructure",
    subtitle: "Gemini APIs · Workflow Automation · REST APIs · Multi-Venture Systems",
    category: "Generative AI & Infra",
    status: "Active Internship",
    summary:
      "Applied Generative AI engineering and digital infrastructure work supporting multi-venture web applications, Gemini API integrations, REST workflows, and structured data handling.",
    problem:
      "Early-stage venture operations require reliable, maintainable web touchpoints, API-driven automation, and structured LLM integrations without brittle manual processes.",
    methodology: [
      "Implemented Gemini API integrations with structured prompt engineering for deterministic application outputs.",
      "Built and maintained REST API workflows, automated validation checks, and structured JSON data handling.",
      "Supported front-end web infrastructure, technical documentation, and iterative debugging across venture deployments.",
    ],
    architecture: [
      { label: "Client Interfaces", detail: "Responsive web portals and structured intake forms" },
      { label: "REST API Layer", detail: "Validated payloads, routing, and service orchestration" },
      {
        label: "Gemini AI Engine",
        detail: "Prompt templates, structured generation & RAG workflows",
      },
      {
        label: "Automation & Ops",
        detail: "Automated notification workflows and maintainable deployment scripts",
      },
    ],
    techStack: [
      "Gemini APIs",
      "Generative AI",
      "Prompt Engineering",
      "REST APIs",
      "Python",
      "Workflow Automation",
    ],
    repoUrl: "https://github.com/Rama-cha123/SZ-VENTURES",
    verifiedNotes:
      "Verified public repository (`Rama-cha123/SZ-VENTURES`). Confidential business internals and unverified metrics are intentionally omitted.",
    featured: true,
    visualType: "sz-infra",
  },
  {
    slug: "tb-ms-medical-diagnosis",
    code: "ML—04",
    title: "TB & MS Medical Diagnosis System",
    subtitle: "CNN · TensorFlow · Keras · OpenCV · Flask",
    category: "Computer Vision",
    status: "Experimental Research",
    summary:
      "End-to-end deep learning classification system for Tuberculosis chest X-rays and Multiple Sclerosis MRI scans, featuring pre-inference medical image validation.",
    problem:
      "Standard image classifiers silently score non-medical or wrong-modality uploads; robust clinical prototypes need input verification alongside CNN classification.",
    methodology: [
      "Image validation module verifies dimensions, grayscale histogram profiles, and edge density before inference.",
      "Custom CNN architecture (Conv + ReLU, MaxPooling, Dropout) trained with binary crossentropy and Adam.",
      "Served through a Flask web interface for accessible upload and classification feedback.",
    ],
    architecture: [
      { label: "Image Upload", detail: "PNG / JPEG medical scan ingestion via Flask" },
      {
        label: "Modality Validator",
        detail: "Dimension, grayscale histogram, and edge-density sanity checks",
      },
      {
        label: "CNN Classifier",
        detail: "224×224 normalized tensor inference via TensorFlow/Keras",
      },
      { label: "Diagnostic Output", detail: "Classification label served cleanly to the web UI" },
    ],
    techStack: ["Python", "TensorFlow", "Keras", "OpenCV", "CNN", "Flask"],
    repoUrl: "https://github.com/Rama-cha123/ai-tuberculosis-detection",
    verifiedNotes:
      "Verified public repositories (`ai-tuberculosis-detection` & `ai-tb-ms-detection`). Repository README notes ~95% training / ~92% validation accuracy on the public chest X-ray dataset.",
    featured: false,
    visualType: "standard",
  },
  {
    slug: "employee-salary-prediction",
    code: "ML—05",
    title: "Employee Salary Prediction",
    subtitle: "Scikit-learn · Linear Regression · LabelEncoder · Streamlit",
    category: "AI/ML Systems",
    status: "Completed",
    summary:
      "Interactive Streamlit web application predicting employee compensation from age, occupation, and employee attributes using a trained scikit-learn linear regression pipeline.",
    problem:
      "Demonstrates end-to-end tabular ML workflow from exploratory notebook modeling and categorical encoding to serialized model deployment.",
    methodology: [
      "Exploratory data analysis and regression training in Jupyter Notebook (`Analysis_Modelling.ipynb`).",
      "Categorical occupation encoding via `LabelEncoder` and serialized model artifacts (`.pkl`).",
      "Real-time inference served through a lightweight Streamlit application (`app.py`).",
    ],
    architecture: [
      { label: "Tabular Dataset", detail: "Structured employee sheet preprocessing" },
      { label: "Feature Encoding", detail: "LabelEncoder mapping for occupation categories" },
      { label: "Linear Model", detail: "Scikit-learn regression inference from serialized pickle" },
      {
        label: "Streamlit App",
        detail: "Interactive input controls and instant prediction output",
      },
    ],
    techStack: ["Python", "Scikit-learn", "Pandas", "Streamlit", "Jupyter"],
    repoUrl: "https://github.com/Rama-cha123/Employee_Salary_Prediction-",
    verifiedNotes: "Verified public repository (`Rama-cha123/Employee_Salary_Prediction-`).",
    featured: false,
    visualType: "standard",
  },
];
