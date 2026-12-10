import type { ProjectItem } from "./projectsTypes";

export const PROJECTS_PART_1: ProjectItem[] = [
  {
    id: "scada",
    indexLabel: "01",
    folderName: "01-industrial-iot-scada",
    title: "BiogasPlant — Industrial IoT & SCADA Platform",
    stage: "Production",
    tagline:
      "Multi-plant IoT monitoring platform (EcoDhara / BiogasPlant) polling PLCs, flowmeters & Modbus every 10s with ETL reporting & JWT security.",
    characterReaction:
      "Project 01 is my Production BiogasPlant & EcoDhara SCADA platform — reading PLC/Modbus sensors every 10s and cutting manual reporting by ~40%!",
    stackBadges: ["Python", "Django", "DRF", "MSSQL", "Modbus", "Socket Programming", "JWT"],
    previewImage: "/projects_prn/scada/dashboard-preview.svg",
    tree: [
      {
        id: "scada-readme",
        name: "README.md",
        path: "01-industrial-iot-scada/README.md",
        nodeType: "file",
        fileKind: "markdown",
        language: "markdown",
        content: `# 01. BiogasPlant — Multi-Plant IoT Data Platform & Cloud Reporting System

> **Classification:** \`Production\` — Industrial Automation & Plant Monitoring (EcoDhara)

## Overview
A multi-plant Industrial IoT and SCADA monitoring platform built with Python, Django, Django REST Framework (DRF), socket programming, and MSSQL to ingest live sensor telemetry from PLCs, flowmeters, totalizers, and Modbus devices every 10 seconds.

## Key Capabilities
- **10-Second PLC & Modbus Polling:** Streams plant flow, pressure, and generation readings reliably via Python socket programming.
- **Resilient ETL Pipeline:** Cleans raw sensor feeds (handling null values, power cuts, and sensor errors) into hourly, daily, and monthly generation reports.
- **Setpoint Auto-Control & Alerts:** Triggers buzzer alerts when flow crosses high/low limits and sends automated alert and daily-report emails.
- **~40% Less Manual Reporting:** Real-time DRF APIs power plant dashboards, plant-level access control, logging, and JWT login.
`,
      },
      {
        id: "scada-arch",
        name: "architecture",
        path: "01-industrial-iot-scada/architecture",
        nodeType: "folder",
        children: [
          {
            id: "scada-mmd",
            name: "diagram.mmd",
            path: "01-industrial-iot-scada/architecture/diagram.mmd",
            nodeType: "file",
            fileKind: "mermaid",
            content: `flowchart LR
  PLC["PLCs, Flowmeters & Totalizers (Modbus)"] -->|"10s Socket Poll"| ETL["Python ETL & Cleaning Pipeline"]
  ETL -->|"Hourly / Daily / Monthly"| DB[("MSSQL / SQL Server")]
  ETL -->|"Setpoint Breaches"| CTRL["Auto-Control Buzzer & Email Alerts"]
  DB --> API["Django + DRF APIs (JWT Plant Access)"]
  API --> DASH["Real-Time Plant Dashboards & Reports"]`,
          },
        ],
      },
      {
        id: "scada-docs",
        name: "docs",
        path: "01-industrial-iot-scada/docs",
        nodeType: "folder",
        children: [
          {
            id: "scada-workflow",
            name: "workflow.md",
            path: "01-industrial-iot-scada/docs/workflow.md",
            nodeType: "file",
            fileKind: "markdown",
            language: "markdown",
            content: `# End-to-End Working Process

1. **Device Acquisition (Every 10s):** Python socket modules read PLCs, flowmeters, totalizers, and Modbus registers across plants.
2. **ETL Cleaning & Identity Sync:** ETL jobs resolve null frames, power cuts, sensor errors, and user/device identity mismatches before persisting to MSSQL.
3. **Setpoint Auto-Control:** Readings outside configured flow limits trigger buzzer alerts and automated notification emails.
4. **Cloud Reporting & Access:** Plant managers log in with JWT plant-level permissions to view live dashboards and hourly/daily/monthly reports (~40% less manual effort).
`,
          },
          {
            id: "scada-tech",
            name: "technology.json",
            path: "01-industrial-iot-scada/docs/technology.json",
            nodeType: "file",
            fileKind: "code",
            language: "json",
            content: `{
  "project": "BiogasPlant — Multi-Plant IoT Data Platform & Cloud Reporting System",
  "maturity": "Production",
  "backend": ["Python", "Django", "Django REST Framework", "Socket Programming"],
  "industrialProtocols": ["Modbus", "PLCs", "Flowmeters", "Totalizers"],
  "database": ["MSSQL / SQL Server"],
  "security": ["JWT Authentication", "Plant-Level Access Control"],
  "ops": ["ETL Pipelines", "Git", "GitHub", "Production Logging & Monitoring"]
}`,
          },
        ],
      },
      {
        id: "scada-src",
        name: "src",
        path: "01-industrial-iot-scada/src",
        nodeType: "folder",
        children: [
          {
            id: "scada-code",
            name: "telemetry_processor.py",
            path: "01-industrial-iot-scada/src/telemetry_processor.py",
            nodeType: "file",
            fileKind: "code",
            language: "python",
            content: `from dataclasses import dataclass
from datetime import datetime, timezone
from typing import Literal


@dataclass(frozen=True)
class SensorReading:
    node_id: str
    temperature_c: float
    pressure_bar: float
    spindle_rpm: int


def evaluate_machine_health(
    reading: SensorReading,
    max_temp: float = 82.0,
    min_pressure: float = 4.2,
) -> dict[str, object]:
    """Validate incoming PLC frame and emit structured alarm status."""
    alerts: list[str] = []
    severity: Literal["OK", "WARN", "CRITICAL"] = "OK"

    if reading.temperature_c >= max_temp:
        alerts.append(f"Over-temperature: {reading.temperature_c:.1f} C")
        severity = "CRITICAL"
    elif reading.temperature_c >= max_temp - 7.0:
        alerts.append(f"Elevated temperature: {reading.temperature_c:.1f} C")
        severity = "WARN"

    if reading.pressure_bar < min_pressure:
        alerts.append(f"Low line pressure: {reading.pressure_bar:.2f} bar")
        severity = "CRITICAL"

    return {
        "node_id": reading.node_id,
        "severity": severity,
        "alerts": alerts,
        "rpm": reading.spindle_rpm,
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }
`,
          },
        ],
      },
      {
        id: "scada-assets",
        name: "assets",
        path: "01-industrial-iot-scada/assets",
        nodeType: "folder",
        children: [
          {
            id: "scada-shot",
            name: "dashboard-preview.svg",
            path: "01-industrial-iot-scada/assets/screenshots/dashboard-preview.svg",
            nodeType: "file",
            fileKind: "image",
            imageUrl: "/projects_prn/scada/dashboard-preview.svg",
          },
          {
            id: "scada-demo",
            name: "live-telemetry.demo",
            path: "01-industrial-iot-scada/assets/demo/live-telemetry.demo",
            nodeType: "file",
            fileKind: "demo",
            demoConfig: {
              title: "SCADA Live Node Telemetry Simulator",
              mode: "scada",
              steps: [
                { label: "PLC-01 Polling", detail: "Reading holding registers 40001..40012 via Modbus TCP", metric: "12 ms RTT" },
                { label: "Unit Scaling", detail: "Raw ADC values converted to 64.2 °C & 6.84 bar", metric: "10 Hz Sync" },
                { label: "Alarm Engine", detail: "Hysteresis threshold check passed across 24 active nodes", metric: "0 Critical" },
                { label: "HMI Broadcast", detail: "WebSocket delta pushed to operator dashboard", metric: "Live OK" },
              ],
            },
          },
        ],
      },
      {
        id: "scada-contrib",
        name: "CONTRIBUTION.md",
        path: "01-industrial-iot-scada/CONTRIBUTION.md",
        nodeType: "file",
        fileKind: "markdown",
        language: "markdown",
        content: `# My Development Contribution

- Built backend modules for multi-plant IoT monitoring (**BiogasPlant / EcoDhara**) using **Python, Django, DRF, socket programming, and MSSQL**, polling PLCs, flowmeters, totalizers, and Modbus devices every 10 seconds.
- Developed the **ETL cleaning & aggregation pipeline** handling null values, power cuts, sensor errors, and device/user identity mismatches into hourly, daily, and monthly reports.
- Added **setpoint-based auto-control** (buzzer alerts on out-of-range flow) and automated alert / daily-report emails, reducing manual reporting work by **~40%**.
- Implemented plant-level access control, JWT authentication, logging, monitoring, and live production deployment support.
`,
      },
    ],
  },
  {
    id: "vision",
    indexLabel: "02",
    folderName: "02-ai-vision-quality-inspection",
    title: "Quality Inspection System — Multi-Camera YOLOv8 AI",
    stage: "Production",
    tagline:
      "Real-time quality check across 4–6 wireless RTSP IP cameras using custom YOLOv8 (.pt), OpenCV, QR verification & Django Master Server.",
    characterReaction:
      "Project 02 runs custom YOLOv8 (.pt) models over 4–6 live RTSP camera streams with QR master-data checks and multi-processing!",
    stackBadges: ["Python", "YOLOv8", "OpenCV", "RTSP", "FastAPI", "Django DRF", "SQL"],
    previewImage: "/projects_prn/vision/inspection-preview.svg",
    tree: [
      {
        id: "vision-readme",
        name: "README.md",
        path: "02-ai-vision-quality-inspection/README.md",
        nodeType: "file",
        fileKind: "markdown",
        language: "markdown",
        content: `# 02. Quality Inspection System — Multi-Camera AI-Based Quality Check

> **Classification:** \`Production\` — Multi-Camera Production Line Vision

## Overview
A real-time automated quality inspection system built with **Python**, **OpenCV**, and custom **YOLOv8 (.pt)** models connected to **4–6 wireless IP cameras over RTSP** on the production line, using multi-threading and multi-processing for low-latency streaming and QR code product verification.

## Core Capabilities
- **Multi-Camera RTSP Streaming:** Concurrent multi-threaded capture and multi-processed inference across 4–6 IP cameras.
- **QR Master Verification:** Scans each product QR code and verifies it against master data via REST APIs before inspection.
- **Custom YOLOv8 Defect Detection:** Sensor or timer triggers frame capture, classifying defects into crisp **OK / Not OK** outputs.
- **Django Master Server Analytics:** Syncs inspection images, timestamps, product IDs, and results across checkpoints for quality analytics.
`,
      },
      {
        id: "vision-arch",
        name: "architecture",
        path: "02-ai-vision-quality-inspection/architecture",
        nodeType: "folder",
        children: [
          {
            id: "vision-mmd",
            name: "diagram.mmd",
            path: "02-ai-vision-quality-inspection/architecture/diagram.mmd",
            nodeType: "file",
            fileKind: "mermaid",
            content: `flowchart TD
  CAM["4–6 Wireless IP Cameras (RTSP)"] --> MT["Multi-Threaded Frame Readers"]
  QR["QR Code Scan + Sensor / Timer Trigger"] --> API["FastAPI / REST Master Check"]
  MT --> MP["Multi-Processing YOLOv8 (.pt) + OpenCV"]
  API -->|"Verified Product ID"| MP
  MP -->|"OK / Not OK + Image + Timestamp"| MASTER["Django REST Master Server"]
  MASTER --> SQL[("SQL Inspection Database")]
  MASTER --> ANALYTICS["Multi-Station Quality Reports"]`,
          },
        ],
      },
      {
        id: "vision-docs",
        name: "docs",
        path: "02-ai-vision-quality-inspection/docs",
        nodeType: "folder",
        children: [
          {
            id: "vision-workflow",
            name: "workflow.md",
            path: "02-ai-vision-quality-inspection/docs/workflow.md",
            nodeType: "file",
            fileKind: "markdown",
            language: "markdown",
            content: `# Multi-Camera Inspection Workflow

1. **QR Product Identification:** Part arrives; QR code is scanned and validated against master records via REST APIs before checking.
2. **Low-Latency RTSP Stream:** Multi-threading keeps 4–6 wireless RTSP camera buffers fresh while avoiding frame lag.
3. **Triggered YOLOv8 Inference:** Sensor signal or timer grabs the inspection frame and runs custom YOLOv8 (\`.pt\`) defect detection via multi-processing.
4. **Master Server Aggregation:** Posts inspection image, timestamp, product ID, and **OK / Not OK** verdict to the Django REST Master Server for checkpoint reports.
`,
          },
          {
            id: "vision-tech",
            name: "technology.json",
            path: "02-ai-vision-quality-inspection/docs/technology.json",
            nodeType: "file",
            fileKind: "code",
            language: "json",
            content: `{
  "project": "Quality Inspection System — Multi-Camera AI-Based Quality Check",
  "maturity": "Production",
  "visionStack": ["Python", "OpenCV", "YOLOv8 (.pt)", "RTSP", "Multi-threading", "Multi-processing"],
  "backend": ["FastAPI", "Django REST Framework", "REST APIs", "SQL"],
  "features": ["4-6 Wireless IP Cameras", "QR Verification", "Master Server Quality Analytics"]
}`,
          },
        ],
      },
      {
        id: "vision-src",
        name: "src",
        path: "02-ai-vision-quality-inspection/src",
        nodeType: "folder",
        children: [
          {
            id: "vision-code",
            name: "vision_pipeline.py",
            path: "02-ai-vision-quality-inspection/src/vision_pipeline.py",
            nodeType: "file",
            fileKind: "code",
            language: "python",
            content: `import cv2
import numpy as np


def inspect_surface_roi(frame_bgr: np.ndarray, min_defect_area: int = 120) -> dict:
    """Detect surface anomalies inside calibrated ROI using OpenCV."""
    gray = cv2.cvtColor(frame_bgr, cv2.COLOR_BGR2GRAY)
    clahe = cv2.createCLAHE(clipLimit=2.2, tileGridSize=(8, 8))
    normalized = clahe.apply(gray)

    blurred = cv2.GaussianBlur(normalized, (5, 5), 0)
    edges = cv2.Canny(blurred, threshold1=45, threshold2=140)
    kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (3, 3))
    closed = cv2.morphologyEx(edges, cv2.MORPH_CLOSE, kernel)

    contours, _ = cv2.findContours(closed, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    defects = [
        cv2.boundingRect(cnt)
        for cnt in contours
        if cv2.contourArea(cnt) >= min_defect_area
    ]

    return {
        "passed": len(defects) == 0,
        "defect_count": len(defects),
        "bounding_boxes": defects,
    }
`,
          },
        ],
      },
      {
        id: "vision-assets",
        name: "assets",
        path: "02-ai-vision-quality-inspection/assets",
        nodeType: "folder",
        children: [
          {
            id: "vision-shot",
            name: "inspection-preview.svg",
            path: "02-ai-vision-quality-inspection/assets/screenshots/inspection-preview.svg",
            nodeType: "file",
            fileKind: "image",
            imageUrl: "/projects_prn/vision/inspection-preview.svg",
          },
          {
            id: "vision-demo",
            name: "inspection-loop.demo",
            path: "02-ai-vision-quality-inspection/assets/demo/inspection-loop.demo",
            nodeType: "file",
            fileKind: "demo",
            demoConfig: {
              title: "AI Vision Frame-by-Frame Inspection Demo",
              mode: "vision",
              steps: [
                { label: "Frame Capture", detail: "Part enters inspection booth; camera trigger fired", metric: "30 FPS" },
                { label: "CLAHE + ROI", detail: "Lighting normalized and datum alignment locked", metric: "4.1 ms" },
                { label: "Defect Check", detail: "Contour + ML surface model verified zero scratches", metric: "99.1% Conf" },
                { label: "Line Decision", detail: "Pass pulse dispatched & batch record logged via DRF", metric: "PASS" },
              ],
            },
          },
        ],
      },
      {
        id: "vision-contrib",
        name: "CONTRIBUTION.md",
        path: "02-ai-vision-quality-inspection/CONTRIBUTION.md",
        nodeType: "file",
        fileKind: "markdown",
        language: "markdown",
        content: `# My Development Contribution

- Built the real-time multi-camera inspection engine using **Python, OpenCV, custom YOLOv8 (.pt) models, multi-threading, and multi-processing** across **4–6 wireless RTSP IP cameras**.
- Added **QR code scanning** and built **FastAPI / REST APIs** to verify product IDs against master data before inspection.
- Implemented sensor/timer triggered capture producing clear **OK / Not OK** outputs and syncing images, timestamps, and verdicts to the **Django REST Master Server** for checkpoint analytics.
`,
      },
    ],
  },
  {
    id: "fleet",
    indexLabel: "03",
    folderName: "03-fleet-fuel-management",
    title: "Fleet Fuel Management Application",
    stage: "Production",
    tagline:
      "Trip fuel tracking, mileage anomaly detection, receipt reconciliation & role-based fleet analytics.",
    characterReaction:
      "Project 03 is the Fleet Fuel Management App — great example of Django REST business rules catching fuel anomalies!",
    stackBadges: ["Python", "Django", "DRF", "SQL", "React", "REST APIs"],
    previewImage: "/projects_prn/fleet/analytics-preview.svg",
    tree: [
      {
        id: "fleet-readme",
        name: "README.md",
        path: "03-fleet-fuel-management/README.md",
        nodeType: "file",
        fileKind: "markdown",
        language: "markdown",
        content: `# 03. Fleet Fuel Management Application

> **Classification:** \`Production\` — Logistics & Fuel Audit Platform

## Overview
A full-stack fleet fuel management application built to track commercial vehicle fuel fills, odometer mileage, route trips, and suspected fuel drainage or over-billing anomalies across active vehicles.

## Highlights
- **Mileage & Efficiency Ledger:** Computes rolling km/L efficiency per vehicle, driver, and route corridor.
- **Anomaly Flagging:** Alerts fleet supervisors when fuel delta vs. odometer distance deviates from baseline tolerances.
- **Invoice & Pump Reconciliation:** Links driver fuel entries with receipt audits and monthly cost summaries.
`,
      },
      {
        id: "fleet-arch",
        name: "architecture",
        path: "03-fleet-fuel-management/architecture",
        nodeType: "folder",
        children: [
          {
            id: "fleet-mmd",
            name: "diagram.mmd",
            path: "03-fleet-fuel-management/architecture/diagram.mmd",
            nodeType: "file",
            fileKind: "mermaid",
            content: `flowchart LR
  DRV["Driver Fuel Entry / Sensor Sync"] --> API["Django DRF Auth & Validation"]
  API --> ANOM["Efficiency & Drain Anomaly Service"]
  API --> DB[("Relational SQL Ledger")]
  ANOM -->|"Flagged Event"| ALT["Supervisor Alert Queue"]
  DB -->|"Aggregations"| DASH["React Fleet Cost Dashboard"]
  ALT --> DASH`,
          },
        ],
      },
      {
        id: "fleet-docs",
        name: "docs",
        path: "03-fleet-fuel-management/docs",
        nodeType: "folder",
        children: [
          {
            id: "fleet-workflow",
            name: "workflow.md",
            path: "03-fleet-fuel-management/docs/workflow.md",
            nodeType: "file",
            fileKind: "markdown",
            language: "markdown",
            content: `# Fuel Audit Workflow

1. **Refuel Logging:** Driver or telemetry hook submits vehicle ID, odometer reading, liters filled, and pump cost.
2. **Odometer Continuity Check:** Backend validates monotonic odometer progression against previous trip logs.
3. **Efficiency Calculation:** Calculates trip km/L and compares against vehicle class baseline bounds.
4. **Supervisor Review:** Outlier entries enter an audit queue for fleet managers with exportable reports.
`,
          },
          {
            id: "fleet-tech",
            name: "technology.json",
            path: "03-fleet-fuel-management/docs/technology.json",
            nodeType: "file",
            fileKind: "code",
            language: "json",
            content: `{
  "project": "Fleet Fuel Management Application",
  "maturity": "Production",
  "backend": ["Python", "Django", "Django REST Framework"],
  "database": ["SQL", "SQLite / PostgreSQL"],
  "frontend": ["React", "JavaScript", "Responsive Tables"],
  "security": ["Token / JWT Auth", "Role Permissions"]
}`,
          },
        ],
      },
      {
        id: "fleet-src",
        name: "src",
        path: "03-fleet-fuel-management/src",
        nodeType: "folder",
        children: [
          {
            id: "fleet-code",
            name: "fuel_anomaly.py",
            path: "03-fleet-fuel-management/src/fuel_anomaly.py",
            nodeType: "file",
            fileKind: "code",
            language: "python",
            content: `from dataclasses import dataclass


@dataclass
class RefuelLog:
    vehicle_code: str
    prev_odometer_km: float
    curr_odometer_km: float
    liters_filled: float
    expected_km_per_liter: float


def check_fuel_efficiency(log: RefuelLog, tolerance_ratio: float = 0.25) -> dict:
    """Compute actual trip efficiency and flag unexpected fuel variance."""
    distance = log.curr_odometer_km - log.prev_odometer_km
    if distance <= 0 or log.liters_filled <= 0:
        return {"valid": False, "reason": "Invalid odometer or fuel volume"}

    actual_kpl = distance / log.liters_filled
    min_expected = log.expected_km_per_liter * (1.0 - tolerance_ratio)
    flagged = actual_kpl < min_expected

    return {
        "valid": True,
        "vehicle": log.vehicle_code,
        "distance_km": round(distance, 1),
        "actual_km_per_l": round(actual_kpl, 2),
        "anomaly_flagged": flagged,
    }
`,
          },
        ],
      },
      {
        id: "fleet-assets",
        name: "assets",
        path: "03-fleet-fuel-management/assets",
        nodeType: "folder",
        children: [
          {
            id: "fleet-shot",
            name: "analytics-preview.svg",
            path: "03-fleet-fuel-management/assets/screenshots/analytics-preview.svg",
            nodeType: "file",
            fileKind: "image",
            imageUrl: "/projects_prn/fleet/analytics-preview.svg",
          },
          {
            id: "fleet-demo",
            name: "fleet-audit.demo",
            path: "03-fleet-fuel-management/assets/demo/fleet-audit.demo",
            nodeType: "file",
            fileKind: "demo",
            demoConfig: {
              title: "Fleet Fuel Anomaly Detection Simulation",
              mode: "fleet",
              steps: [
                { label: "Trip Submitted", detail: "MH-12-TR-4410 logged 412 km & 85 L refuel", metric: "4.85 km/L" },
                { label: "Odometer Audit", detail: "Continuity verified against dispatch checkpoint", metric: "Verified" },
                { label: "Variance Scan", detail: "Compared against baseline 4.7 km/L vehicle class", metric: "+3.2% OK" },
                { label: "Ledger Updated", detail: "Monthly fleet spend summary & CSV audit updated", metric: "Synced" },
              ],
            },
          },
        ],
      },
      {
        id: "fleet-contrib",
        name: "CONTRIBUTION.md",
        path: "03-fleet-fuel-management/CONTRIBUTION.md",
        nodeType: "file",
        fileKind: "markdown",
        language: "markdown",
        content: `# My Development Contribution

- Architected the **Django + DRF REST API**, relational fuel/trip models, and role permissions.
- Built the **mileage validation & anomaly alerting logic** to catch inconsistent odometer or pump entries.
- Created fleet cost summary views and clean data export pipelines.
`,
      },
    ],
  },
  {
    id: "rag-todo",
    indexLabel: "04",
    folderName: "04-agentic-ai-rag-todo",
    title: "AI Agentic Task Management — RAG, MCP & Google ADK",
    stage: "Prototype",
    tagline:
      "Django DRF task platform where Google ADK + Gemini queries a 50-page ChromaDB RAG guide and executes MCP task-creation tools.",
    characterReaction:
      "Project 04 connects Django DRF, a 50-page ChromaDB RAG pipeline, an MCP tool server, and Google ADK + Gemini API!",
    stackBadges: ["Python", "Django DRF", "Google ADK", "Gemini API", "MCP", "RAG", "ChromaDB"],
    previewImage: "/projects_prn/rag-todo/preview.svg",
    tree: [
      {
        id: "rag-readme",
        name: "README.md",
        path: "04-agentic-ai-rag-todo/README.md",
        nodeType: "file",
        fileKind: "markdown",
        language: "markdown",
        content: `# 04. AI Agentic Task Management System — RAG, MCP & Google ADK

> **Classification:** \`Prototype\` — Policy-Grounded Agentic Task Automation

## Overview
An AI agentic task management system built with **Python**, **Django REST Framework (DRF)**, **ChromaDB**, **MCP (Model Context Protocol)**, **Google ADK**, and the **Gemini API**. The system reads a 50-page organizational rules and coding-guidelines PDF/document, embeds chunks into ChromaDB, and lets an agent automatically apply matching rules and working-hour guidelines when creating tasks.

## Key Capabilities
- **Django DRF Task & Rules Backend:** Manages tasks, coding rules, and working-hour guidelines over clean REST endpoints.
- **50-Page RAG Pipeline:** Splits rules documents into chunks, converts text into tokens and embeddings, and stores vectors in **ChromaDB**.
- **MCP Server + Google ADK Agent:** Exposes task-creation tools over MCP so the **Gemini API** agent queries RAG rules first and then creates compliant tasks via DRF.
`,
      },
      {
        id: "rag-arch",
        name: "architecture",
        path: "04-agentic-ai-rag-todo/architecture",
        nodeType: "folder",
        children: [
          {
            id: "rag-mmd",
            name: "diagram.mmd",
            path: "04-agentic-ai-rag-todo/architecture/diagram.mmd",
            nodeType: "file",
            fileKind: "mermaid",
            content: `sequenceDiagram
  actor User
  participant ADK as Google ADK Agent (Gemini API)
  participant RAG as ChromaDB RAG (50-Page Guidelines)
  participant MCP as MCP Task Tool Server
  participant DRF as Django REST Task Backend
  User->>ADK: "Create user authentication system task"
  ADK->>RAG: Query coding rules & working-hour guidelines
  RAG-->>ADK: Matched rule chunks & estimated hours
  ADK->>MCP: Call create_task() tool with rule-aware params
  MCP->>DRF: POST /api/tasks/ (REST API)
  DRF-->>MCP: Persisted task record
  MCP-->>ADK: Created task confirmation
  ADK-->>User: Compliant task created with cited rules`,
          },
        ],
      },
      {
        id: "rag-docs",
        name: "docs",
        path: "04-agentic-ai-rag-todo/docs",
        nodeType: "folder",
        children: [
          {
            id: "rag-workflow",
            name: "workflow.md",
            path: "04-agentic-ai-rag-todo/docs/workflow.md",
            nodeType: "file",
            fileKind: "markdown",
            language: "markdown",
            content: `# Agentic Execution Loop

1. **Knowledge Ingestion:** A 50-page rules and coding-guidelines document is chunked, tokenized into embeddings, and indexed inside **ChromaDB**.
2. **User Request:** User asks the agent to create a task (e.g., *"create user authentication system task"*).
3. **RAG Policy Lookup:** The **Google ADK + Gemini** agent retrieves matching coding rules and working-hour guidelines from ChromaDB.
4. **MCP Tool Execution:** The agent invokes the **MCP Server** task-creation tool, which persists the structured task in the **Django REST Framework** backend.
`,
          },
          {
            id: "rag-tech",
            name: "technology.json",
            path: "04-agentic-ai-rag-todo/docs/technology.json",
            nodeType: "file",
            fileKind: "code",
            language: "json",
            content: `{
  "project": "AI Agentic Task Management System — RAG, MCP & Google ADK",
  "maturity": "Prototype",
  "agentStack": ["Google ADK", "Gemini API", "MCP (Model Context Protocol)"],
  "retrieval": ["RAG Pipeline", "ChromaDB", "Embeddings", "50-Page Rules Doc"],
  "backend": ["Python", "Django", "Django REST Framework (DRF)", "REST APIs"]
}`,
          },
        ],
      },
      {
        id: "rag-src",
        name: "src",
        path: "04-agentic-ai-rag-todo/src",
        nodeType: "folder",
        children: [
          {
            id: "rag-code",
            name: "mcp_todo_tools.py",
            path: "04-agentic-ai-rag-todo/src/mcp_todo_tools.py",
            nodeType: "file",
            fileKind: "code",
            language: "python",
            content: `from dataclasses import dataclass, field
from typing import Literal


@dataclass
class TodoRecord:
    id: str
    title: str
    priority: Literal["low", "medium", "high"]
    context_refs: list[str] = field(default_factory=list)
    completed: bool = False


class MCPTaskToolRegistry:
    """Typed tool surface exposed to Google ADK / Gemini agents."""

    def __init__(self) -> None:
        self._tasks: dict[str, TodoRecord] = {}

    def create_task(
        self,
        title: str,
        priority: Literal["low", "medium", "high"] = "medium",
        context_refs: list[str] | None = None,
    ) -> dict:
        task_id = f"TASK-{len(self._tasks) + 1:03d}"
        record = TodoRecord(
            id=task_id,
            title=title.strip(),
            priority=priority,
            context_refs=context_refs or [],
        )
        self._tasks[task_id] = record
        return {"status": "created", "task_id": task_id, "priority": priority}
`,
          },
        ],
      },
      {
        id: "rag-assets",
        name: "assets",
        path: "04-agentic-ai-rag-todo/assets",
        nodeType: "folder",
        children: [
          {
            id: "rag-shot",
            name: "preview.svg",
            path: "04-agentic-ai-rag-todo/assets/screenshots/preview.svg",
            nodeType: "file",
            fileKind: "image",
            imageUrl: "/projects_prn/rag-todo/preview.svg",
          },
          {
            id: "rag-demo",
            name: "agent-rag.demo",
            path: "04-agentic-ai-rag-todo/assets/demo/agent-rag.demo",
            nodeType: "file",
            fileKind: "demo",
            demoConfig: {
              title: "ADK + MCP + RAG Planning Trace",
              mode: "agent",
              steps: [
                { label: "RAG Retrieval", detail: "Matched 4 context chunks from workspace docs", metric: "0.89 Sim" },
                { label: "Gemini Plan", detail: "Decomposed goal into 3 dependency-ordered tasks", metric: "3 Steps" },
                { label: "MCP Tool Call", detail: "Invoked create_task() via typed MCP contract", metric: "200 OK" },
                { label: "UI Sync", detail: "Tasks materialized in board with source citations", metric: "Ready" },
              ],
            },
          },
        ],
      },
      {
        id: "rag-contrib",
        name: "CONTRIBUTION.md",
        path: "04-agentic-ai-rag-todo/CONTRIBUTION.md",
        nodeType: "file",
        fileKind: "markdown",
        language: "markdown",
        content: `# My Development Contribution

- Built the **Python & Django REST Framework (DRF)** backend storing tasks, coding rules, and working-hour guidelines.
- Built the **RAG pipeline** to read a 50-page rules & coding-guidelines document, split chunks, generate embeddings, and store vectors in **ChromaDB**.
- Created an **MCP (Model Context Protocol) server** with task-creation tools and wired a **Google ADK + Gemini API** agent to query RAG policies and create tasks automatically in Django REST.
`,
      },
    ],
  },
  {
    id: "hospital",
    indexLabel: "05",
    folderName: "05-ai-hospital-management",
    title: "AI-Powered Hospital Management System",
    stage: "Prototype",
    tagline:
      "Smart patient intake, AI triage summarization, appointment scheduling & EMR workflow built with Django + Gemini.",
    characterReaction:
      "Project 05 combines Django healthcare workflows with Gemini triage summaries — clean role separation and structured records!",
    stackBadges: ["Django", "DRF", "Gemini", "LLM", "SQL", "React"],
    previewImage: "/projects_prn/hospital/preview.svg",
    tree: [
      {
        id: "hosp-readme",
        name: "README.md",
        path: "05-ai-hospital-management/README.md",
        nodeType: "file",
        fileKind: "markdown",
        language: "markdown",
        content: `# 05. AI-Powered Hospital Management System

> **Classification:** \`Prototype\` — Clinical Operations & AI Intake Assistant

## Overview
A hospital administration and outpatient workflow prototype pairing structured **Django + SQL** Electronic Medical Record (EMR) management with an assistive **Gemini LLM** layer that summarizes patient intake notes and helps route priority appointments.

## Key Modules
- **Patient Registration & Visit History:** Structured demographics, vitals, and visit timelines.
- **AI Intake Pre-Summary:** Generates concise doctor-facing bullet points from patient symptom descriptions (strictly assistive, non-diagnostic).
- **Doctor Slot Scheduler:** Collision-free appointment booking with department filtering.
`,
      },
      {
        id: "hosp-arch",
        name: "architecture",
        path: "05-ai-hospital-management/architecture",
        nodeType: "folder",
        children: [
          {
            id: "hosp-mmd",
            name: "diagram.mmd",
            path: "05-ai-hospital-management/architecture/diagram.mmd",
            nodeType: "file",
            fileKind: "mermaid",
            content: `flowchart LR
  PT["Patient Intake Form"] --> DRF["Django DRF Clinical Gateway"]
  DRF -->|"Sanitized Symptom Text"| AI["Gemini Triage Summarizer"]
  AI -->|"Structured Urgency Hint"| DRF
  DRF --> EMR[("SQL Patient & Visit DB")]
  DRF --> DOC["Doctor & Front-Desk Portal"]`,
          },
        ],
      },
      {
        id: "hosp-docs",
        name: "docs",
        path: "05-ai-hospital-management/docs",
        nodeType: "folder",
        children: [
          {
            id: "hosp-workflow",
            name: "workflow.md",
            path: "05-ai-hospital-management/docs/workflow.md",
            nodeType: "file",
            fileKind: "markdown",
            language: "markdown",
            content: `# Outpatient Workflow

1. **Check-In:** Front desk records patient vitals and chief complaint.
2. **AI Brief Generation:** Backend sends anonymized symptom notes to Gemini to extract key timelines and suggested department routing.
3. **Scheduling:** Available specialist slots are matched and locked transactionally in SQL.
4. **Consultation:** Doctor views the concise summary alongside full historical records and logs prescriptions.
`,
          },
          {
            id: "hosp-tech",
            name: "technology.json",
            path: "05-ai-hospital-management/docs/technology.json",
            nodeType: "file",
            fileKind: "code",
            language: "json",
            content: `{
  "project": "AI-Powered Hospital Management System",
  "maturity": "Prototype",
  "backend": ["Python", "Django", "DRF"],
  "ai": ["Gemini API", "Structured JSON Prompts"],
  "database": ["SQL", "SQLite"],
  "frontend": ["React", "HTML", "CSS"]
}`,
          },
        ],
      },
      {
        id: "hosp-src",
        name: "src",
        path: "05-ai-hospital-management/src",
        nodeType: "folder",
        children: [
          {
            id: "hosp-code",
            name: "triage_helper.py",
            path: "05-ai-hospital-management/src/triage_helper.py",
            nodeType: "file",
            fileKind: "code",
            language: "python",
            content: `def build_intake_prompt(age: int, vitals: dict[str, str], complaint: str) -> dict:
    """Prepare anonymized intake payload for assistive triage summarization."""
    return {
        "system_instruction": (
            "Summarize clinical intake notes into concise bullets for a physician. "
            "Do not provide diagnoses; highlight red-flag vitals and recommended department."
        ),
        "patient_context": {
            "age_band": f"{(age // 10) * 10}s",
            "vitals": vitals,
            "chief_complaint": complaint.strip(),
        },
        "expected_schema": ["summary_bullets", "suggested_department", "urgency_flag"],
    }
`,
          },
        ],
      },
      {
        id: "hosp-assets",
        name: "assets",
        path: "05-ai-hospital-management/assets",
        nodeType: "folder",
        children: [
          {
            id: "hosp-shot",
            name: "preview.svg",
            path: "05-ai-hospital-management/assets/screenshots/preview.svg",
            nodeType: "file",
            fileKind: "image",
            imageUrl: "/projects_prn/hospital/preview.svg",
          },
          {
            id: "hosp-demo",
            name: "hospital-intake.demo",
            path: "05-ai-hospital-management/assets/demo/hospital-intake.demo",
            nodeType: "file",
            fileKind: "demo",
            demoConfig: {
              title: "AI Intake & Slot Routing Preview",
              mode: "hospital",
              steps: [
                { label: "Vitals Captured", detail: "BP, SpO2 & complaint recorded at check-in", metric: "Intake OK" },
                { label: "PII Stripped", detail: "Personal identifiers excluded before AI call", metric: "Safe" },
                { label: "Gemini Summary", detail: "3-bullet doctor brief & department suggestion generated", metric: "1.1s" },
                { label: "Slot Confirmed", detail: "Transactional appointment slot reserved in SQL", metric: "Booked" },
              ],
            },
          },
        ],
      },
      {
        id: "hosp-contrib",
        name: "CONTRIBUTION.md",
        path: "05-ai-hospital-management/CONTRIBUTION.md",
        nodeType: "file",
        fileKind: "markdown",
        language: "markdown",
        content: `# My Development Contribution

- Designed the **Django EMR relational data model** covering patients, doctors, appointments, and visit notes.
- Implemented **privacy-first prompt sanitization** before summarizing symptom text with Gemini.
- Built transactional appointment booking endpoints preventing double-booked clinical slots.
`,
      },
    ],
  },
];
