export const profile = {
  name: "Nikhil Patwardhan",
  email: "patwardhannikhil900@gmail.com",
  github: "https://github.com/nikhilpatwardhan21",
  linkedin: "https://www.linkedin.com/in/nikhil-patwardhan-770b54277",
  titles: [
    "Python & Generative AI Developer",
    "Backend Engineer",
    "Agentic AI Developer",
    "Python Developer",
  ],
  intro:
    "I build Python APIs for sales and healthcare teams, and AI workflows that let people review documents before processing continues.",
  about:
    "At Bestowal, I build REST APIs for a multi-tenant CRM and troubleshoot authentication and request validation. I�ve also audited slow MongoDB queries on an exam platform. For document processing, I use FastAPI, LangGraph and pgvector to find relevant information and save progress in PostgreSQL so work can resume after a review or interruption.",
  education: "B.E. in Computer Science · Visvesvaraya Technological University",
  details: "Belgaum, Karnataka · Aug 2020 – Jun 2024 · CGPA 7.12/10",
};
export const projects = [
  {
    visual: "acadmea",
    featured: true,
    title: "Acadmea",
    categories: ["Full Stack", "Backend"],
    stack: "MongoDB,Express.js,React,Node.js",
    summary:
      "I helped build a multi-tenant examination platform and audited its API permissions and database queries.",
    screenshot: "/acadmea.png",
    url: "https://acadmea.com/",
    result:
      "I documented missing authorization checks and inefficient queries, then helped prioritize fixes.",
    steps: [
      "React exam interface",
      "Express API routes",
      "MongoDB tenant data",
    ],
    details: [
      "Reviewed database queries and identified missing authorization checks on API endpoints.",
      "Documented defects and helped plan fixes for data protection and reliability.",
    ],
  },
  {
    visual: "crm",
    featured: true,
    title: "BestoCRM (BestoDesk)",
    categories: ["Full Stack", "Backend"],
    stack: "TypeScript,NestJS,Next.js,React Native,MongoDB,Redis",
    summary:
      "I worked on a multi-tenant CRM that connects sales pipelines, social publishing and GPS tracking for field visits.",
    screenshot: "",
    url: "",
    result:
      "Instagram posts could finish processing before publication, and field reps could resume GPS tracking after an app restart.",
    steps: ["Web and mobile apps", "NestJS API", "MongoDB and Redis"],
    details: [
      "I helped prevent false Instagram publishing errors by checking that media processing had finished before sending the publish request.",
      "I helped restore background GPS tracking by reloading authentication tokens from secure storage when the mobile app restarted.",
    ],
  },
  {
    visual: "clinic",
    featured: true,
    title: "BestoClinic",
    categories: ["Full Stack", "Backend"],
    stack: "Python,FastAPI,MongoDB,React,JWT",
    summary:
      "A clinic management system for three user roles that cut patient registration from 10 minutes to under 2.",
    screenshot: "/bestoclinic.png",
    url: "https://bestoclinic.com/",
    result:
      "Registration dropped from 10 minutes to under 2 across a system with three user roles.",
    steps: ["React registration", "FastAPI and JWT", "MongoDB records"],
    details: [
      "Replaced paper registration with a React interface and a Python API.",
      "Integrated JWT authentication for access to healthcare records stored in MongoDB.",
    ],
  },
  {
    visual: "race",
    featured: false,
    title: "F1 Interactive Strategy Assistant & Race Predictor",
    categories: ["Machine Learning", "Generative AI"],
    stack: "Python,Scikit-learn,FastAPI,ChromaDB,OpenAI API",
    summary:
      "Forecasting tire wear from race telemetry and answering strategy questions with FIA regulations.",
    screenshot: "",
    url: "https://github.com/nikhilpatwardhan21/strategy-assistant",
    result:
      "I combined tire wear forecasts with a separate retrieval pipeline for strategy questions.",
    steps: ["Race telemetry", "Random forest", "Tire wear forecast"],
    details: [
      "Loaded data from multiple races in parallel with ThreadPoolExecutor.",
      "Tuned a random forest regression model with GridSearchCV and cross-validation.",
      "Built a separate retrieval pipeline that classifies intent, filters requests and uses web data and FIA regulations to ground answers.",
    ],
  },
  {
    visual: "workflow",
    featured: false,
    title: "Agentic Document Processing System",
    categories: ["Generative AI", "Backend", "Full Stack"],
    stack: "Python,LangGraph,FastAPI,PostgreSQL,pgvector,React,MCP",
    summary:
      "A four-stage document workflow that can resume after interruptions and pause for human approval.",
    screenshot: "",
    url: "https://github.com/nikhilpatwardhan21/doctask-nikhil-patwardhan",
    result: "The four-stage workflow can resume after a process interruption.",
    steps: ["LangGraph workflow", "PostgreSQL state", "React or MCP approval"],
    details: [
      "Designed a deterministic state machine to protect concurrent workflows from state corruption.",
      "Stored workflow state in PostgreSQL and used pgvector for similarity search.",
      "Built a React dashboard for reviewers and exposed approvals to AI agents through an MCP server.",
    ],
  },
];
export const skills = [
  ["Backend", "Python, TypeScript, FastAPI, Django, NestJS, Express.js, Node.js, REST APIs, JWT"],
  [
    "Generative AI",
    "LLMs, LangChain, LangGraph, CrewAI, OpenAI API, RAG, MCP, prompt engineering, multi-agent systems",
  ],
  [
    "Machine learning",
    "Scikit-learn, random forests, GridSearchCV, model evaluation",
  ],
  ["Data stores", "PostgreSQL, MongoDB, SQL, ChromaDB, pgvector, Redis"],
  ["Frontend", "React, Next.js, React Native, JavaScript, HTML5, Tailwind CSS"],
  ["Cloud & tools", "Docker, AWS, Git, GitHub, CI/CD"],
];
export const jobs = [
  [
    "Python Developer Trainee",
    "Bestowal Systems and Services · Pune, Maharashtra",
    "Nov 2025 – Present",
    "I build REST APIs and microservices for a MongoDB CRM, automate business workflows with AI agents and resolve defects in authentication, schema design and request validation.",
  ],
  [
    "Full-Stack Developer Intern",
    "Edurekha · Belgaum, Karnataka",
    "Aug – Oct 2024",
    "I shipped responsive UI components using React, Next.js, React Native, JavaScript, HTML5 and Tailwind CSS to improve usability across the application.",
  ],
];
export const certificates = [
  "Python Bootcamp — Udemy",
  "RAG Pipeline Engineering & Vector Search — Databricks",
  "Multi-Agent Systems with CrewAI",
  "Building Systems with ChatGPT API",
  "SQL for Backend Development — Meta",
  "AWS Foundations — Getting Started with AWS Cloud Essentials",
  "Claude Code in Action — Anthropic",
];
export const stats = [
  ["4", "Stages in the document workflow"],
  ["3", "User roles in BestoClinic"],
  ["10 min", "Paper registration time"],
  ["<2 min", "BestoClinic registration time"],
];
