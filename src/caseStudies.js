// Public-facing case studies summarize the supplied resume without exposing client internals.
export const caseStudies = {
  "01": {
    industry: "Enterprise document intelligence",
    challenge: "Large document collections need secure, context-aware retrieval with answers that can be traced to their source material.",
    solution: "Combine tenant-isolated document namespaces, hybrid retrieval, reranking and LLM answer generation behind scalable APIs.",
    contribution: "Designed multi-tenant RAG workflows, access controls, hybrid retrieval and citation tracing.",
    outcome: "A platform approach for secure document retrieval and source-grounded enterprise question answering.",
    focus: ["Multi-tenant isolation and RBAC", "Dense vector search + BM25", "Cross-encoder reranking and citation tracing"],
    flow: [
      {name:"Document ingestion",short:"Collections",detail:"Enterprise documents are processed and organized into isolated tenant namespaces."},
      {name:"Chunk & embed",short:"Representations",detail:"Document passages are prepared and represented for semantic retrieval."},
      {name:"Hybrid retrieval",short:"Vector + BM25",detail:"Dense vector retrieval and keyword search identify relevant passages."},
      {name:"Reranking",short:"Relevance",detail:"A cross-encoder reranker refines the candidate passages before generation."},
      {name:"Grounded answer",short:"LLM + citations",detail:"The LLM receives retrieved context and returns an answer with source tracing."}
    ],
    supporting:["Python","LlamaIndex","FAISS","FastAPI","PostgreSQL","Pinecone","AWS SageMaker"],
    disclaimer:"High-level public summary based on the resume; tenant data, client integrations and internal deployment details are intentionally omitted."
  },
  "02": {
    industry: "LLM adaptation and evaluation",
    challenge: "Domain-specific tasks require adapting open-source foundation models while keeping experiments configurable and reproducible.",
    solution: "Create a YAML-configured pipeline for dataset preparation, instruction formatting, parameter-efficient fine-tuning, evaluation and deployment.",
    contribution: "Built workflows using LoRA/QLoRA and PEFT, with experiment tracking through Weights & Biases.",
    outcome: "A reusable fine-tuning workflow for classification, named entity recognition and domain-specific question answering.",
    focus:["YAML-driven model and training configuration","LLaMA 3 and Mistral 7B adaptation","Experiment tracking and reproducibility"],
    flow:[
      {name:"Dataset preparation",short:"Task data",detail:"Datasets are cleaned and formatted into instruction examples for the target task."},
      {name:"Configuration",short:"YAML",detail:"Model selection, datasets and training hyperparameters are controlled through configuration."},
      {name:"Fine-tuning",short:"LoRA / QLoRA",detail:"PEFT methods adapt foundation models while reducing trainable parameter requirements."},
      {name:"Evaluation",short:"Benchmarks",detail:"Model outputs are evaluated against task-specific criteria and datasets."},
      {name:"Experiment tracking",short:"W&B / SageMaker",detail:"Training metrics and experiments are tracked to support comparison and reproducibility."}
    ],
    supporting:["Hugging Face Transformers","LoRA","QLoRA","PEFT","Weights & Biases","AWS SageMaker"],
    disclaimer:"Conceptual pipeline summary; specific benchmark scores and model deployment endpoints were not stated in the resume."
  },
  "03": {
    industry: "Production machine-learning operations",
    challenge: "Production models can degrade as live data and feature distributions diverge from training baselines.",
    solution: "Monitor predictions and feature statistics, detect drift using configurable thresholds and orchestrate alerting and retraining workflows.",
    contribution: "Developed monitoring services and integrated FastAPI, Kafka, PostgreSQL, Airflow, Grafana and MLflow.",
    outcome: "A monitoring and retraining service designed to improve model observability and support reliable production operations.",
    focus:["Prediction and feature-distribution monitoring","Configurable drift detection","Automated alerting and retraining orchestration"],
    flow:[
      {name:"Prediction events",short:"FastAPI",detail:"Prediction requests and outputs are captured by service endpoints."},
      {name:"Event processing",short:"Kafka",detail:"Kafka supports prediction logging and event-driven monitoring workflows."},
      {name:"Metrics & baselines",short:"PostgreSQL",detail:"Model metrics and monitoring data are stored for comparison against baseline distributions."},
      {name:"Drift detection",short:"Thresholds",detail:"Live feature and prediction distributions are compared with baselines using configurable thresholds."},
      {name:"Alert & retrain",short:"Airflow / MLflow",detail:"Airflow orchestrates alerting and retraining workflows; MLflow supports model lifecycle tracking and Grafana visualizes metrics."}
    ],
    supporting:["FastAPI","Apache Kafka","PostgreSQL","Grafana","AWS","MLflow","Airflow"],
    disclaimer:"Conceptual public summary based on the resume; operational thresholds and production performance metrics were not specified."
  }
};
