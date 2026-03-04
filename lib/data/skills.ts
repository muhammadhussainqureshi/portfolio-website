export type SkillGroup = {
  category: string;
  skills: string[];
};

export const skills: SkillGroup[] = [
  {
    category: 'Languages',
    skills: ['Python', 'SQL', 'TypeScript', 'Bash', 'R'],
  },
  {
    category: 'ML / DL',
    skills: ['PyTorch', 'TensorFlow', 'scikit-learn', 'HuggingFace', 'JAX', 'XGBoost', 'LangChain'],
  },
  {
    category: 'MLOps',
    skills: ['MLflow', 'Weights & Biases', 'DVC', 'Docker', 'Kubernetes', 'Airflow'],
  },
  {
    category: 'Data',
    skills: ['Pandas', 'Apache Spark', 'dbt', 'BigQuery', 'Snowflake', 'Kafka'],
  },
  {
    category: 'Cloud',
    skills: ['AWS SageMaker', 'AWS S3', 'AWS Lambda', 'GCP Vertex AI', 'Azure ML'],
  },
  {
    category: 'Tooling',
    skills: ['Git', 'Linux', 'FastAPI', 'Streamlit', 'Jupyter', 'Terraform'],
  },
];
