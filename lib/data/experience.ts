export type Experience = {
  company: string;
  role: string;
  period: string;
  achievements: string[];
};

export const experience: Experience[] = [
  {
    company: 'Anthropic',
    role: 'Senior ML Engineer',
    period: '2024 — Present',
    achievements: [
      'Led fine-tuning and RLHF infrastructure for production language models serving 120K+ daily active users.',
      'Reduced p99 inference latency by 40% through quantization, batching, and speculative decoding.',
      'Designed automated red-teaming evaluation pipelines covering 2,000+ adversarial test cases.',
    ],
  },
  {
    company: 'Scale AI',
    role: 'ML Engineer',
    period: '2022 — 2024',
    achievements: [
      'Built multimodal data labeling quality pipeline that cut annotation error rate from 8% to 1.2%.',
      'Architected a distributed active learning system that reduced labeling cost by 35% on vision tasks.',
      'Shipped computer vision models for autonomous vehicle perception to three Tier-1 automotive clients.',
    ],
  },
  {
    company: 'Databricks',
    role: 'Data Engineer',
    period: '2021 — 2022',
    achievements: [
      'Designed and maintained 40+ production Spark pipelines processing 5TB/day of customer telemetry.',
      'Migrated legacy ETL jobs to Delta Lake architecture, improving query performance by 6× on average.',
    ],
  },
  {
    company: 'DataRobot',
    role: 'Data Scientist',
    period: '2020 — 2021',
    achievements: [
      'Delivered churn prediction models for three enterprise clients with 88–92% AUC, directly informing $2M in retention campaigns.',
      'Automated feature engineering pipelines that cut model iteration time from 3 days to 4 hours.',
    ],
  },
];
