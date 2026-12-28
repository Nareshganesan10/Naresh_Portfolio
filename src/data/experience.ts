export const experience = [
  {
    company: 'LTIMindtree', role: 'Senior Software Engineer', client: 'GE (General Electric)', period: 'Jul 2025 — Present',
    points: [
      'Develop backend REST APIs using Python and Flask for monitoring, streaming and reporting data from electrical appliances and industrial machinery.',
      'Build and maintain Kubernetes-based microservices integrating Flask, PostgreSQL, Redis and Apache Kafka.',
      'Added time-window chunking to year-long third-party API pulls of inverter temperature and fan-speed data, reducing memory usage and preventing OOMKilled Kubernetes pods.',
      'Implement scheduled workloads using Kubernetes CronJobs and integrate AWS services such as S3 where required.',
    ],
  },
  {
    company: 'Blazeclan', role: 'Senior Cloud Application Developer', client: 'HDFC Insurance', period: 'Aug 2024 — Jul 2025',
    points: [
      'Fixed inconsistent location validation for attendance and lead creation using WGS-84 geodesic distance checks (GeographicLib) in AWS Lambda.',
      'Developed REST APIs for an insurance-agent platform supporting attendance, lead management, lead closure and customer communication.',
      'Built services using a serverless AWS architecture with Lambda, API Gateway, DynamoDB, SNS and Amazon Pinpoint.',
      'Integrated third-party services such as Gupshup for WhatsApp notifications and supported email communication workflows.',
    ],
  },
  {
    company: 'Hexaware Technologies', role: 'Software Engineer', client: 'CME Group', period: 'Sep 2020 — Aug 2024',
    points: [
      'Automated day-to-day manual monitoring activities with scripts.',
      'Rewrote legacy ETL processes to improve performance and scalability.',
      'Developed Python data-processing utilities to automate data ingestion and validation.',
      'Containerized data workflows using Docker and automated deployments through Jenkins CI/CD.',
      'Worked with PostgreSQL and AWS RDS for data storage and retrieval.',
    ],
  },
];
