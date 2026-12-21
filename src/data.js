// Portfolio content adapted from the Senior AI/ML Engineer resume (8 years).
export const projects = [
  {
    id: "01", title: "Enterprise RAG Platform", type: "Enterprise / Generative AI",
    group: "GenAI & RAG", status: "Enterprise project", period: "2024",
    headline: "Secure, source-grounded intelligence for enterprise documents.",
    description: "An enterprise Retrieval-Augmented Generation platform designed to process large document collections and provide context-aware answers through LLMs.",
    contribution: "Designed multi-tenant retrieval, hybrid search, source tracing and scalable FastAPI services.",
    stack: ["Python", "LlamaIndex", "FAISS", "FastAPI", "PostgreSQL", "Pinecone", "AWS SageMaker"],
    url: "", tone: "cyan", symbol: "brain",
    notes: ["Isolated document namespaces and role-based access control", "Hybrid dense vector and BM25 retrieval with cross-encoder reranking", "Citation tracing for transparent, traceable answers"]
  },
  {
    id: "02", title: "LLM Fine-Tuning & Evaluation Pipeline", type: "LLM Engineering / MLOps",
    group: "LLM Engineering", status: "Engineering project", period: "2024",
    headline: "Configurable model adaptation, evaluation and experimentation.",
    description: "An end-to-end pipeline for adapting open-source foundation models to domain-specific tasks through dataset preparation, LoRA/QLoRA training, evaluation and deployment.",
    contribution: "Implemented YAML-driven training configuration, model fine-tuning workflows and experiment tracking.",
    stack: ["Python", "Hugging Face", "LoRA", "QLoRA", "PEFT", "W&B", "AWS SageMaker"],
    url: "", tone: "violet", symbol: "workflow",
    notes: ["Configuration-driven model, dataset and hyperparameter selection", "Fine-tuning LLaMA 3 and Mistral 7B for classification, NER and domain QA", "Weights & Biases experiment tracking and reproducibility"]
  },
  {
    id: "03", title: "Model Monitoring & Automated Retraining", type: "Production ML / MLOps",
    group: "MLOps", status: "Engineering project", period: "2024",
    headline: "Keeping production models observable and resilient to drift.",
    description: "A real-time monitoring service tracking model performance, prediction distributions, feature statistics and data drift, with automated alerting and retraining workflows.",
    contribution: "Designed drift detection, event-driven monitoring and orchestrated retraining integrations.",
    stack: ["Python", "FastAPI", "Apache Kafka", "PostgreSQL", "Grafana", "MLflow", "Airflow", "AWS"],
    url: "", tone: "green", symbol: "database",
    notes: ["Configurable drift thresholds against baseline distributions", "Kafka-based prediction logging and monitoring data pipelines", "Airflow-triggered retraining with Grafana dashboards and MLflow"]
  }
];

export const experience = [
  {
    role: "Lead AI Engineer", company: "Cognizant", period: "Feb 2024 — Present",
    summary: "Designing and deploying enterprise-grade LLM applications, document intelligence platforms and AI automation. Work spans RAG, LoRA/PEFT fine-tuning, LangGraph agents, FastAPI services, AWS deployment and MLOps monitoring."
  },
  {
    role: "Senior AI/ML Engineer", company: "Rizviz International · Remote", period: "Apr 2011 — Jan 2024",
    summary: "Developed predictive machine-learning models, enterprise RAG applications, AI agents and scalable backend APIs. Focus areas included model optimization, evaluation, AWS deployment and intelligent workflow automation."
  },
  {
    role: "Machine Learning Engineer", company: "Arbisoft · Lahore, Pakistan", period: "Mar 2018 — Jan 2021",
    summary: "Built predictive models and AI-powered solutions, developed data processing pipelines with Python, Pandas, NumPy and SQL, optimized model performance and integrated models into production APIs."
  }
];

export const skillGroups = [
  { number: "01", title: "LLM & Generative AI", subtitle: "Retrieval, agents & fine-tuning", skills: ["RAG", "LLM Fine-Tuning", "LoRA / QLoRA", "PEFT", "LangChain", "LangGraph", "LlamaIndex", "AI Agents", "Embeddings", "Reranking"] },
  { number: "02", title: "Machine Learning", subtitle: "Models & intelligence", skills: ["PyTorch", "TensorFlow", "Scikit-learn", "XGBoost", "LightGBM", "Neural Networks", "Classification", "Regression", "Anomaly Detection", "SHAP"] },
  { number: "03", title: "Backend & Data", subtitle: "Applications & pipelines", skills: ["Python", "FastAPI", "Flask", "Django", "REST APIs", "Pandas", "NumPy", "SQL", "PySpark", "Kafka"] },
  { number: "04", title: "MLOps & Cloud", subtitle: "Production & delivery", skills: ["AWS", "Docker", "Kubernetes", "MLflow", "CI/CD", "Airflow", "Weights & Biases", "Model Monitoring", "SageMaker", "Scalable Serving"] }
];
