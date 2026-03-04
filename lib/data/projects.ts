export type Project = {
  id: string;
  name: string;
  description: string;
  tech: string[];
  outcome: string;
  category: 'llm' | 'vision' | 'ml' | 'data' | 'research' | 'mlops';
  links: {
    github?: string;
    live?: string;
    paper?: string;
  };
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: 'ragbase',
    name: 'RAGBase',
    description:
      'Production retrieval-augmented generation system combining dense vector search with BM25 sparse retrieval, deployed across three enterprise clients.',
    tech: ['Python', 'LangChain', 'FAISS', 'FastAPI', 'PostgreSQL', 'Docker'],
    outcome: '34% reduction in hallucination rate, p95 latency < 400ms',
    category: 'llm',
    links: { github: 'https://github.com/hussainqureshi' },
    featured: true,
  },
  {
    id: 'visionpipe',
    name: 'VisionPipe',
    description:
      'End-to-end computer vision pipeline for automated defect detection on a manufacturing line, running inference at the edge on NVIDIA Jetson.',
    tech: ['PyTorch', 'YOLOv8', 'OpenCV', 'TensorRT', 'ONNX'],
    outcome: '94.2% precision · 12ms inference · 0 manual inspections in production',
    category: 'vision',
    links: { github: 'https://github.com/hussainqureshi' },
  },
  {
    id: 'streamsync',
    name: 'StreamSync',
    description:
      'Real-time data engineering platform that ingests, transforms, and routes 2M+ events per day from distributed IoT sensors to a data warehouse.',
    tech: ['Apache Kafka', 'Spark Streaming', 'dbt', 'BigQuery', 'Airflow'],
    outcome: '2M events/day · 99.97% uptime · 3× throughput vs. batch predecessor',
    category: 'data',
    links: { github: 'https://github.com/hussainqureshi' },
  },
  {
    id: 'forecastml',
    name: 'ForecastML',
    description:
      'Multi-horizon demand forecasting system using ensemble of Temporal Fusion Transformers and gradient-boosted trees for retail inventory optimization.',
    tech: ['PyTorch Forecasting', 'XGBoost', 'scikit-learn', 'MLflow', 'AWS SageMaker'],
    outcome: '3× more accurate than statistical baseline · $1.4M inventory savings',
    category: 'ml',
    links: { github: 'https://github.com/hussainqureshi' },
  },
  {
    id: 'neuraltext',
    name: 'NeuralText',
    description:
      'Domain-adaptive fine-tuning framework for instruction-following LLMs using LoRA on medical and legal corpora, with automated evaluation pipelines.',
    tech: ['HuggingFace', 'LoRA', 'PEFT', 'Weights & Biases', 'vLLM'],
    outcome: '91% task accuracy · 8× parameter efficiency vs. full fine-tune',
    category: 'llm',
    links: { github: 'https://github.com/hussainqureshi', paper: '#' },
  },
  {
    id: 'experiment-tracker',
    name: 'ExperimentHub',
    description:
      'Internal MLOps observability platform built for a 30-person ML team — unified dashboard for experiment tracking, model registry, and deployment gating.',
    tech: ['Next.js', 'FastAPI', 'MLflow', 'PostgreSQL', 'Grafana'],
    outcome: '500+ experiments tracked · 60% faster model promotion cycle',
    category: 'mlops',
    links: { github: 'https://github.com/hussainqureshi', live: '#' },
  },
];
