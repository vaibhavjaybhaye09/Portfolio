export interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface ExperienceEntry {
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface JourneyMilestone {
  phase: string;
  title: string;
  detail: string;
}

export interface CertificationEntry {
  title: string;
  issuer: string;
  focus: string;
}

export const PROFILE = {
  name: "Vaibhav Jaybhaye",
  shortName: "Vaibhav",
  handle: "vaibhavjaybhaye09",
  role: "Python Backend, Industrial IoT & Agentic AI Developer",
  location: "Pune, India",
  phone: "+91-9356889170",
  email: "jaybhayevaibhav162@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/vaibhav-jaybhaye-a9a10b25b",
  githubUrl: "https://github.com/vaibhavjaybhaye09",
  resumePath: "/resume/vaibhav-resume.pdf",
  heroBadge: "Python Backend Developer • Pune, India",
  heroSubheadline:
    "Python Backend Developer with hands-on experience building REST APIs, backend automation, and data pipelines for industrial IoT/SCADA systems (EcoDhara & BiogasPlant), real-time YOLOv8 multi-camera vision inspection, and RAG/MCP AI agent applications.",
  cursorLines: [
    {
      cursorName: "vaibhav.py",
      color: "#7C3AED",
      text: "Python Backend Developer @ Automation Technix, Pune (Django, DRF, FastAPI, MSSQL).",
    },
    {
      cursorName: "vision_cv",
      color: "#6D28D9",
      text: "YOLOv8 + OpenCV + RTSP multi-camera quality inspection & edge automation.",
    },
    {
      cursorName: "agent_mcp",
      color: "#241C15",
      text: "Google ADK + Gemini API + MCP + ChromaDB RAG pipelines built end-to-end.",
    },
  ],
  floatingTechIcons: [
    { name: "Python", icon: "/icons/python.svg", tag: "Core Backend" },
    { name: "Django", icon: "/icons/django.svg", tag: "DRF & FastAPI" },
    { name: "React", icon: "/icons/react.svg", tag: "Dashboards" },
    { name: "AI", icon: "/icons/ai.svg", tag: "RAG & ChromaDB" },
    { name: "ML", icon: "/icons/ml.svg", tag: "YOLOv8 & OpenCV" },
    { name: "Gemini", icon: "/icons/gemini.svg", tag: "Google ADK" },
    { name: "MCP", icon: "/icons/mcp.svg", tag: "Tool Calling" },
  ],
  aboutIntro:
    "I am Vaibhav Jaybhaye, a Python Backend Developer based in Pune, India, comfortable handling backend services end-to-end — from database design (MSSQL/SQLite/ChromaDB) and REST API development to deployment and production support. After completing an intensive 8-month Python Full Stack & Data Analysis course and internship at ITpreneur, Pune, I joined Automation Technix, Pune, where I build industrial IoT/SCADA monitoring services, ETL pipelines, and automated reporting platforms alongside YOLOv8 computer vision and Agentic AI systems.",
  aboutTypingLines: [
    {
      cursorName: "backend_api",
      color: "#7C3AED",
      text: "Backend & Data: Python, Django, DRF, FastAPI, Socket Programming, MSSQL & ETL.",
    },
    {
      cursorName: "iot_vision",
      color: "#6D28D9",
      text: "Industrial IoT & CV: Modbus/PLC polling, EcoDhara SCADA, YOLOv8 & OpenCV over RTSP.",
    },
    {
      cursorName: "genai_mcp",
      color: "#241C15",
      text: "Agentic AI Stack: Google ADK, Gemini API, MCP servers, LangChain, OpenAI API & ChromaDB.",
    },
  ],
  education: [
    {
      degree: "B.E. — Computer Science & Engineering",
      institution: "Rajarshi Shahu College of Engg., Buldhana",
      period: "2021 – 2025",
      location: "Buldhana, Maharashtra",
      highlights: [
        "Focused on Software Engineering, Database Management Systems (SQL), Computer Networks, and AI fundamentals.",
        "Built applied backend, computer vision, and RAG/agentic engineering projects.",
      ],
    },
    {
      degree: "HSC — Science",
      institution: "Mahatma Jyotiba Fuley Higher Sec. School",
      period: "2020 – 2021",
      location: "Maharashtra",
      highlights: ["Higher Secondary Certificate in Science stream."],
    },
    {
      degree: "SSC",
      institution: "Shree Shivaji High School, Deoulgaon Raja",
      period: "2018 – 2019",
      location: "Deoulgaon Raja",
      highlights: ["Secondary School Certificate."],
    },
  ] as EducationEntry[],
  experience: [
    {
      role: "Python Full Stack & Data Analysis Intern (8-Month Course & Internship)",
      organization: "ITpreneur, Pune",
      location: "Pune, India",
      period: "2025 • 8 Months",
      summary:
        "Completed an intensive 8-month Python Full Stack Development + Data Analysis training and internship program in Pune.",
      highlights: [
        "Built full-stack web applications and REST APIs using Python, Django, Django REST Framework (DRF), HTML, CSS, JavaScript, and SQL.",
        "Applied Python data analysis, relational querying, data cleaning, and reporting pipelines across hands-on capstone modules.",
        "Practiced version control with Git & GitHub, modular backend structuring, and API debugging.",
      ],
      stack: ["Python", "Django", "DRF", "SQL", "Data Analysis", "JavaScript", "Git"],
    },
    {
      role: "Python Backend Developer",
      organization: "Automation Technix, Pune",
      location: "Pune, India",
      period: "Jan 2026 – Present",
      summary:
        "Building and maintaining production Python backend services, REST APIs, and ETL pipelines for industrial automation and plant-monitoring platforms (EcoDhara).",
      highlights: [
        "Built and maintained Python backend services and REST APIs for industrial automation and plant-monitoring platforms (EcoDhara).",
        "Created automated reporting tools that reduced manual reporting work by ~40%.",
        "Built Django REST Framework APIs to power real-time industrial dashboards and data charts.",
        "Built ETL pipelines to collect device data and fix user/device identity mismatches in production.",
        "Built and deployed a local application with Wi-Fi-based communication for on-site monitoring.",
        "Used Git and GitHub for version control, and supported deployment, debugging, logging, and production issues.",
      ],
      stack: ["Python", "Django", "DRF", "FastAPI", "MSSQL", "ETL Pipelines", "Git"],
    },
  ] as ExperienceEntry[],
  journey: [
    {
      phase: "01",
      title: "B.E. Computer Science & Engg. (2021–2025)",
      detail:
        "Graduated in Computer Science & Engineering from Rajarshi Shahu College of Engg., Buldhana with strong backend and SQL fundamentals.",
    },
    {
      phase: "02",
      title: "ITpreneur Pune — 8-Month Course & Internship (2025)",
      detail:
        "Completed an 8-month Python Full Stack Development + Data Analysis program and internship in Pune building Django APIs and data workflows.",
    },
    {
      phase: "03",
      title: "Automation Technix, Pune (Jan 2026 – Present)",
      detail:
        "Delivering production IoT/SCADA backends (EcoDhara & BiogasPlant), ETL pipelines, Modbus socket polling, and ~40% faster automated reporting.",
    },
    {
      phase: "04",
      title: "Multi-Camera YOLOv8 Vision & Agentic AI",
      detail:
        "Built real-time RTSP + YOLOv8 inspection stations and RAG + ChromaDB + MCP + Google ADK agentic task platforms.",
    },
  ] as JourneyMilestone[],
  certifications: [
    {
      title: "Python Full Stack Development + Data Analyst",
      issuer: "ITpreneur, Pune (2025)",
      focus: "8-Month Full Stack Django/DRF Engineering & Python Data Analysis",
    },
    {
      title: "Introduction to Cloud Computing",
      issuer: "IBM / Coursera",
      focus: "Cloud Architecture, Virtualization & Deployment Fundamentals",
    },
  ] as CertificationEntry[],
};
