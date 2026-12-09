export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accentTag: string;
  icon: string;
  items: {
    name: string;
    level: string;
    detail: string;
  }[];
  guideTip: string;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "backend",
    title: "Backend Development",
    subtitle: "REST APIs, socket telemetry & industrial backend automation",
    accentTag: "Core Strength",
    icon: "/icons/django.svg",
    guideTip: "My daily production toolkit! Python, Django, DRF, FastAPI, Socket Programming & JWT/OAuth2.",
    items: [
      { name: "Python", level: "Production", detail: "Backend services, ETL pipelines & multi-processing" },
      { name: "Django & DRF", level: "Production", detail: "REST APIs, JWT auth, OAuth2 & dashboards" },
      { name: "FastAPI", level: "Applied", detail: "High-throughput inference & station APIs" },
      { name: "REST APIs & Sockets", level: "Production", detail: "Modbus/PLC polling & Wi-Fi local comms" },
    ],
  },
  {
    id: "aiml",
    title: "AI / ML & Vision",
    subtitle: "Multi-camera RTSP quality inspection & edge inference",
    accentTag: "Industrial CV",
    icon: "/icons/opencv.svg",
    guideTip: "Real-time YOLOv8 (.pt) + OpenCV across 4–6 wireless RTSP IP cameras with QR verification!",
    items: [
      { name: "YOLOv8 & ML", level: "Applied", detail: "Custom .pt defect detection & OK/Not OK scoring" },
      { name: "OpenCV & RTSP", level: "Production", detail: "Multi-threaded camera feeds & QR scanning" },
      { name: "Computer Vision", level: "Production", detail: "Sensor/timer triggered part inspection" },
    ],
  },
  {
    id: "genai",
    title: "Generative AI",
    subtitle: "Grounded RAG pipelines, embeddings & LLM orchestration",
    accentTag: "LLM & RAG",
    icon: "/icons/gemini.svg",
    guideTip: "Chunking 50-page guideline docs into ChromaDB embeddings and querying with Gemini & LangChain!",
    items: [
      { name: "Gemini & OpenAI API", level: "Applied", detail: "Grounded reasoning & rule verification" },
      { name: "RAG & ChromaDB", level: "Applied", detail: "Document chunking, tokens & vector search" },
      { name: "LangChain & LLMs", level: "Applied", detail: "Context chains & structured extraction" },
    ],
  },
  {
    id: "agentic",
    title: "Agentic AI",
    subtitle: "Autonomous tool-calling agents & MCP servers",
    accentTag: "ADK + MCP",
    icon: "/icons/mcp.svg",
    guideTip: "I build Model Context Protocol (MCP) servers and Google ADK agents that execute Django REST tools!",
    items: [
      { name: "Google ADK", level: "Prototype", detail: "Agent workflow & Gemini tool orchestration" },
      { name: "MCP", level: "Prototype", detail: "Model Context Protocol task-creation servers" },
      { name: "AI Agents", level: "Applied", detail: "RAG-grounded planning & policy compliance" },
      { name: "Tool Calling", level: "Applied", detail: "Typed schema execution against DRF APIs" },
    ],
  },
  {
    id: "database",
    title: "Database",
    subtitle: "Industrial SQL Server, edge SQLite & vector storage",
    accentTag: "Data Layer",
    icon: "/icons/sqlite.svg",
    guideTip: "Production MSSQL / SQL Server telemetry tables, SQLite buffering & ChromaDB vectors.",
    items: [
      { name: "MSSQL / SQL Server", level: "Production", detail: "10s IoT telemetry, ETL & reporting queries" },
      { name: "SQLite & SQL", level: "Production", detail: "Relational modeling & local persistence" },
      { name: "ChromaDB", level: "Applied", detail: "Vector embeddings store for RAG retrieval" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "Industrial dashboards, data charts & web UIs",
    accentTag: "UI / UX",
    icon: "/icons/react.svg",
    guideTip: "Interactive industrial dashboards & full-stack web views with React, JS, HTML, and CSS.",
    items: [
      { name: "React", level: "Applied", detail: "Interactive dashboards & live monitoring views" },
      { name: "JavaScript", level: "Applied", detail: "Async API consumption & chart interfaces" },
      { name: "HTML & CSS", level: "Production", detail: "Responsive layouts & glassmorphism UI" },
    ],
  },
  {
    id: "tools",
    title: "DevOps & Tools",
    subtitle: "Version control, containers, reverse proxies & Linux",
    accentTag: "Dev Workflow",
    icon: "/icons/linux.svg",
    guideTip: "Git, GitHub, Docker, Nginx, CI/CD concepts, and Linux deployment support.",
    items: [
      { name: "Git & GitHub", level: "Daily", detail: "Version control & production issue tracking" },
      { name: "Docker & Nginx", level: "Basic", detail: "Containerized apps & reverse proxy setup" },
      { name: "Linux & CI/CD", level: "Daily", detail: "Deployment support, logging & monitoring" },
    ],
  },
];
