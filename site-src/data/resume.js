export const contact = {
  email: 'aveepsitchowdhury@gmail.com',
  linkedin: 'https://www.linkedin.com/in/aveepsit',
  github: 'https://github.com/aveepsit',
};

export const lede =
  'Six years building React, Node.js and NestJS platforms on AWS and Azure, and now adding LLM features with the OpenAI SDK, LangChain and CrewAI. I’m looking for a full-stack AI engineering role.';

export const figures = [
  { value: 6, suffix: '', label: 'Years at Tata Consultancy Services' },
  { value: 21, suffix: '+', label: 'Modular REST API components shipped' },
  { value: 100, suffix: '+', label: 'Code reviews led for 12 engineers' },
];

export const roles = [
  {
    title: 'Senior Full Stack Engineer',
    when: 'Apr 2023 to now',
    points: [
      'Built a Value Stream Analytics platform for manufacturing insights with React, Node.js and NestJS.',
      'Shipped 21+ modular REST API components.',
      'Cut key API response times to under 100 ms with Redis caching and query optimization.',
      'Built custom authentication for B2B and B2C users, with RBAC and ABAC access control.',
      'Brought LCP under 2 s with lazy loading and caching.',
      'Led 100+ code reviews for 12 engineers and coordinated releases with DevOps and stakeholders.',
    ],
  },
  {
    title: 'Full Stack Engineer',
    when: 'Sep 2021 to Apr 2023',
    points: [
      'Built a GxP- and GDPR-compliant document management system with React and Express.js.',
      'Added audit and tracking views so compliance users could follow each document’s workflow.',
      'Wrote APIs for multipart uploads and asynchronous blob processing.',
      'Ran OCR keyword extraction at scale on pipelines built with Kafka and Amazon SQS.',
      'Kept data in sync across Denodo, ServiceNow, Microsoft Graph and workforce systems.',
    ],
  },
  {
    title: 'Backend Developer',
    when: 'Oct 2020 to Sep 2021',
    points: [
      'Built backend search with Spring Boot for a high-volume library search platform.',
      'Designed the Oracle data models behind it.',
      'Sped up search with custom Elasticsearch indexing, keyword management, tuned SQL and hybrid search logic.',
      'Set up Playwright for automated testing and wrote unit tests in Jasmine.',
    ],
  },
];

export const skills = [
  ['Languages', 'TypeScript, JavaScript, Java, Python, SQL, NoSQL'],
  ['Frontend', 'React, Next.js, Redux, Material UI, Tailwind CSS, Bootstrap, HTML, CSS'],
  ['Backend', 'Node.js, NestJS, Express.js, GraphQL, REST APIs, Swagger, microservices'],
  ['AI and data', 'OpenAI SDK, LangChain, CrewAI, Databricks app development'],
  ['Databases', 'PostgreSQL, MongoDB, Azure Cosmos DB, Azure SQL, Redis, Elasticsearch'],
  ['Cloud and DevOps', 'Azure, AWS, Docker, Kubernetes, Kafka, Amazon SQS, GitHub Actions, Terraform, CI/CD'],
  ['Tools', 'Git, Jira, Postman, SonarQube, CodeQL, Checkmarx'],
];

// Shown on the skills map: the inner ring first, then the outer ring.
export const skillMap = {
  inner: ['AWS', 'Azure', 'Kafka', 'PostgreSQL'],
  outer: ['React', 'Next.js', 'TypeScript', 'NestJS', 'CrewAI', 'OpenAI SDK', 'LangChain', 'Node.js'],
};

export const certs = [
  ['Jun 2026', 'Databricks Data Analyst Associate'],
  ['May 2026', 'Microsoft Azure Developer (AZ-204)'],
  ['Jan 2026', 'GitHub Copilot (GH-300)'],
  ['Jan 2026', 'GitHub Actions (GH-200)'],
  ['Dec 2025', 'GitHub Foundations (GH-900)'],
  ['Oct 2025', 'Oracle OCI Certified Generative AI Professional'],
];

export const education = {
  degree: 'B.Tech in Computer Science and Engineering',
  school: 'West Bengal University of Technology, Kolkata',
  when: '2016 to 2020',
};

export const project = {
  name: 'Customer Complaint Manager',
  status: 'In progress',
  summary:
    'A GenAI tool that sorts customer complaints by category and priority, then routes each one to the right team. It uses sentiment analysis and calls OpenAI and OpenAI-compatible APIs through the OpenAI SDK.',
  stack: 'Python, OpenAI SDK, sentiment analysis',
  demo: 'https://youtu.be/OW7M10YPp-g',
  thumb: 'https://i.ytimg.com/vi/OW7M10YPp-g/hqdefault.jpg',
};
