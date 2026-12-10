import type { ProjectItem } from "./projectsTypes";

function makeAdditionalTemplateProject(
  indexLabel: string,
  folderName: string,
  title: string,
  focusArea: string,
  sampleCodeTitle: string,
  sampleCode: string
): ProjectItem {
  return {
    id: `project-${indexLabel}`,
    indexLabel,
    folderName,
    title,
    stage: "Learning",
    tagline: `Customizable ${focusArea} project slot — pre-wired with README, Mermaid diagram, code editor & preview.`,
    characterReaction: `Project ${indexLabel} is a ready-to-customize ${focusArea} slot! Edit src/data/projectsPart2.ts to swap in your next build.`,
    stackBadges: ["Python", "Django", "React", "AI", "SQL", "Git"],
    previewImage: "/projects_prn/extra/template-preview.svg",
    tree: [
      {
        id: `p${indexLabel}-readme`,
        name: "README.md",
        path: `${folderName}/README.md`,
        nodeType: "file",
        fileKind: "markdown",
        language: "markdown",
        content: `# ${indexLabel}. ${title}

> **Classification:** \`Learning\` / Customizable Portfolio Slot

## Purpose
This project folder is pre-structured for **${focusArea}** and ready to populate with your specific project repository details, architecture diagram, code samples, and live screenshots.

## How to Customize
1. Open \`src/data/projectsPart2.ts\` in this portfolio workspace.
2. Replace the title, \`stage\` (\`Production\` | \`Prototype\` | \`Learning\`), description, and stack badges.
3. Drop real screenshots into \`public/projects_prn/\` and update \`imageUrl\`.
`,
      },
      {
        id: `p${indexLabel}-arch`,
        name: "architecture",
        path: `${folderName}/architecture`,
        nodeType: "folder",
        children: [
          {
            id: `p${indexLabel}-mmd`,
            name: "diagram.mmd",
            path: `${folderName}/architecture/diagram.mmd`,
            nodeType: "file",
            fileKind: "mermaid",
            content: `flowchart LR
  IN["Client / Sensor Input"] --> API["Python / Django API Layer"]
  API --> AI["AI / Business Logic Module"]
  AI --> DB[("SQL / SQLite Storage")]
  API --> UI["React Frontend View"]`,
          },
        ],
      },
      {
        id: `p${indexLabel}-docs`,
        name: "docs",
        path: `${folderName}/docs`,
        nodeType: "folder",
        children: [
          {
            id: `p${indexLabel}-workflow`,
            name: "workflow.md",
            path: `${folderName}/docs/workflow.md`,
            nodeType: "file",
            fileKind: "markdown",
            language: "markdown",
            content: `# Project ${indexLabel} Workflow Template

1. **Input / Trigger:** Define user request, webhook, or hardware event trigger.
2. **Processing:** Document backend validation, ML/LLM orchestration, or data transform steps.
3. **Persistence & Output:** Explain database storage, notifications, and UI presentation.
`,
          },
          {
            id: `p${indexLabel}-tech`,
            name: "technology.json",
            path: `${folderName}/docs/technology.json`,
            nodeType: "file",
            fileKind: "code",
            language: "json",
            content: `{
  "slot": "${indexLabel}",
  "focusArea": "${focusArea}",
  "maturity": "Learning",
  "recommendedStack": ["Python", "Django / DRF", "React", "SQL", "Git"]
}`,
          },
        ],
      },
      {
        id: `p${indexLabel}-src`,
        name: "src",
        path: `${folderName}/src`,
        nodeType: "folder",
        children: [
          {
            id: `p${indexLabel}-code`,
            name: sampleCodeTitle,
            path: `${folderName}/src/${sampleCodeTitle}`,
            nodeType: "file",
            fileKind: "code",
            language: "python",
            content: sampleCode,
          },
        ],
      },
      {
        id: `p${indexLabel}-assets`,
        name: "assets",
        path: `${folderName}/assets`,
        nodeType: "folder",
        children: [
          {
            id: `p${indexLabel}-shot`,
            name: "preview.svg",
            path: `${folderName}/assets/screenshots/preview.svg`,
            nodeType: "file",
            fileKind: "image",
            imageUrl: "/projects_prn/extra/template-preview.svg",
          },
          {
            id: `p${indexLabel}-demo`,
            name: "slot-demo.demo",
            path: `${folderName}/assets/demo/slot-demo.demo`,
            nodeType: "file",
            fileKind: "demo",
            demoConfig: {
              title: `${title} — Interactive Flow Template`,
              mode: "template",
              steps: [
                { label: "Configure Slot", detail: `Target domain: ${focusArea}`, metric: "Ready" },
                { label: "Attach Code", detail: `Edit ${sampleCodeTitle} with your real module`, metric: "Monaco" },
                { label: "Diagram Sync", detail: "Customize Mermaid nodes in architecture/diagram.mmd", metric: "Mermaid" },
                { label: "Deploy Showcase", detail: "Recruiters can inspect all 8 deliverables inside IDE", metric: "Live" },
              ],
            },
          },
        ],
      },
      {
        id: `p${indexLabel}-contrib`,
        name: "CONTRIBUTION.md",
        path: `${folderName}/CONTRIBUTION.md`,
        nodeType: "file",
        fileKind: "markdown",
        language: "markdown",
        content: `# My Development Contribution

- Slot reserved for **${title}** (${focusArea}).
- Replace these bullet points with your exact architecture decisions, APIs built, and measurable outcomes.
`,
      },
    ],
  };
}

export const PROJECTS_PART_2: ProjectItem[] = [
  {
    id: "prn",
    indexLabel: "06",
    folderName: "06-dynamic-prn-monitoring",
    title: "Dynamic PRN Monitoring System",
    stage: "Production",
    tagline:
      "Dynamic record/PRN lifecycle tracking, instant status validation, audit logging & alert dashboards.",
    characterReaction:
      "Project 06 is the Dynamic PRN Monitoring System — built for reliable status tracking, live filtering, and clean audit trails!",
    stackBadges: ["Python", "Django", "DRF", "SQL", "React", "REST APIs"],
    previewImage: "/projects_prn/prn_assets/preview.svg",
    tree: [
      {
        id: "prn-readme",
        name: "README.md",
        path: "06-dynamic-prn-monitoring/README.md",
        nodeType: "file",
        fileKind: "markdown",
        language: "markdown",
        content: `# 06. Dynamic PRN Monitoring System

> **Classification:** \`Production\` — Real-Time Tracking & Operational Compliance

## Overview
A dynamic PRN (Production / Reference Number) monitoring platform enabling teams to register active PRN streams, track real-time state transitions across checkpoints, detect stalled workflows, and audit every status change.

## Key Capabilities
- **Dynamic Rule Configuration:** Define custom checkpoint sequences per PRN workflow type without redeploying backend code.
- **SLA & Bottleneck Alerts:** Highlights delayed or stalled PRN batches immediately in the operations queue.
- **Immutable Event Trail:** Every state change captures actor, timestamp, and transition metadata.
`,
      },
      {
        id: "prn-arch",
        name: "architecture",
        path: "06-dynamic-prn-monitoring/architecture",
        nodeType: "folder",
        children: [
          {
            id: "prn-mmd",
            name: "diagram.mmd",
            path: "06-dynamic-prn-monitoring/architecture/diagram.mmd",
            nodeType: "file",
            fileKind: "mermaid",
            content: `flowchart TD
  SCAN["Checkpoint Event / Operator Scan"] --> API["Django DRF Transition Endpoint"]
  API --> RULES["Dynamic PRN Stage Validator"]
  RULES -->|"Valid Transition"| DB[("SQL PRN & Audit Ledger")]
  RULES -->|"SLA Breach"| ALERT["Stall Notification Service"]
  DB --> UI["React Live PRN Monitor Board"]
  ALERT --> UI`,
          },
        ],
      },
      {
        id: "prn-docs",
        name: "docs",
        path: "06-dynamic-prn-monitoring/docs",
        nodeType: "folder",
        children: [
          {
            id: "prn-workflow",
            name: "workflow.md",
            path: "06-dynamic-prn-monitoring/docs/workflow.md",
            nodeType: "file",
            fileKind: "markdown",
            language: "markdown",
            content: `# Monitoring Lifecycle

1. **PRN Registration:** New PRN record initializes with a dynamic checkpoint template.
2. **Checkpoint Updates:** Scanners or portal users post stage completions to the DRF API.
3. **Transition Validation:** Server verifies transition order and computes elapsed dwell time.
4. **Live Board Refresh:** Operations dashboard highlights active, delayed, and completed PRNs in real time.
`,
          },
          {
            id: "prn-tech",
            name: "technology.json",
            path: "06-dynamic-prn-monitoring/docs/technology.json",
            nodeType: "file",
            fileKind: "code",
            language: "json",
            content: `{
  "project": "Dynamic PRN Monitoring System",
  "maturity": "Production",
  "backend": ["Python", "Django", "Django REST Framework"],
  "database": ["SQL", "Indexed Audit Logs"],
  "frontend": ["React", "JavaScript", "Live Filter Grid"],
  "ops": ["Git", "Linux"]
}`,
          },
        ],
      },
      {
        id: "prn-src",
        name: "src",
        path: "06-dynamic-prn-monitoring/src",
        nodeType: "folder",
        children: [
          {
            id: "prn-code",
            name: "prn_state_machine.py",
            path: "06-dynamic-prn-monitoring/src/prn_state_machine.py",
            nodeType: "file",
            fileKind: "code",
            language: "python",
            content: `from datetime import datetime, timezone


def validate_prn_transition(
    ordered_stages: list[str],
    current_stage: str,
    next_stage: str,
) -> dict[str, object]:
    """Ensure PRN advances smoothly along configured dynamic stages."""
    if current_stage not in ordered_stages or next_stage not in ordered_stages:
        return {"allowed": False, "reason": "Unknown stage in workflow template"}

    curr_idx = ordered_stages.index(current_stage)
    next_idx = ordered_stages.index(next_stage)
    if next_idx != curr_idx + 1:
        return {
            "allowed": False,
            "reason": f"Out-of-order transition: {current_stage} -> {next_stage}",
        }

    return {
        "allowed": True,
        "from": current_stage,
        "to": next_stage,
        "recorded_at": datetime.now(timezone.utc).isoformat(),
    }
`,
          },
        ],
      },
      {
        id: "prn-assets",
        name: "assets",
        path: "06-dynamic-prn-monitoring/assets",
        nodeType: "folder",
        children: [
          {
            id: "prn-shot",
            name: "preview.svg",
            path: "06-dynamic-prn-monitoring/assets/screenshots/preview.svg",
            nodeType: "file",
            fileKind: "image",
            imageUrl: "/projects_prn/prn_assets/preview.svg",
          },
          {
            id: "prn-demo",
            name: "prn-stream.demo",
            path: "06-dynamic-prn-monitoring/assets/demo/prn-stream.demo",
            nodeType: "file",
            fileKind: "demo",
            demoConfig: {
              title: "Dynamic PRN Stage Transition Demo",
              mode: "prn",
              steps: [
                { label: "PRN Initialized", detail: "Assigned dynamic 4-stage compliance pipeline", metric: "PRN-8841" },
                { label: "Stage 2 Scan", detail: "Transition validated from INTAKE -> VERIFIED", metric: "Allowed" },
                { label: "SLA Timer", detail: "Dwell duration 4m 12s within 15m threshold", metric: "On Time" },
                { label: "Audit Persisted", detail: "Actor, timestamp & payload logged in SQL", metric: "100% Trace" },
              ],
            },
          },
        ],
      },
      {
        id: "prn-contrib",
        name: "CONTRIBUTION.md",
        path: "06-dynamic-prn-monitoring/CONTRIBUTION.md",
        nodeType: "file",
        fileKind: "markdown",
        language: "markdown",
        content: `# My Development Contribution

- Designed the **configurable stage transition engine** in Python/Django so new workflows need zero code deploys.
- Implemented **audit-safe REST endpoints** and fast filtered status views.
- Built SLA delay highlighting and operator status dashboards.
`,
      },
    ],
  },
  {
    id: "rpi",
    indexLabel: "07",
    folderName: "07-raspberry-pi-inspection",
    title: "Raspberry Pi Inspection System",
    stage: "Prototype",
    tagline:
      "Embedded Linux edge inspection node running OpenCV + GPIO actuator triggers + offline SQLite buffering.",
    characterReaction:
      "Project 07 runs directly on Raspberry Pi hardware! Edge Linux, Pi Camera, OpenCV, and GPIO relay control in one compact unit.",
    stackBadges: ["Raspberry Pi", "Linux", "Python", "OpenCV", "SQLite", "GPIO"],
    previewImage: "/projects_prn/rpi/preview.svg",
    tree: [
      {
        id: "rpi-readme",
        name: "README.md",
        path: "07-raspberry-pi-inspection/README.md",
        nodeType: "file",
        fileKind: "markdown",
        language: "markdown",
        content: `# 07. Raspberry Pi Inspection System

> **Classification:** \`Prototype\` — Embedded Linux Edge Vision Hardware

## Overview
A self-contained edge inspection unit built on **Raspberry Pi OS (Linux)** with a Pi Camera module, local **OpenCV** inspection loop, **GPIO relay control** for pass/reject sorting, and offline-first **SQLite** buffering that syncs with a central Django server whenever Wi-Fi/LAN is reachable.

## Why Edge-First?
- **Deterministic Latency:** Local GPIO firing without waiting on cloud round-trips.
- **Resilient Offline Logging:** SQLite store-and-forward queue prevents lost inspection history on unstable factory networks.
`,
      },
      {
        id: "rpi-arch",
        name: "architecture",
        path: "07-raspberry-pi-inspection/architecture",
        nodeType: "folder",
        children: [
          {
            id: "rpi-mmd",
            name: "diagram.mmd",
            path: "07-raspberry-pi-inspection/architecture/diagram.mmd",
            nodeType: "file",
            fileKind: "mermaid",
            content: `flowchart LR
  SENS["IR Proximity Sensor (GPIO In)"] --> PI["Raspberry Pi 4B Linux Service"]
  CAM["Pi Camera Module"] --> PI
  PI -->|"OpenCV Check"| DEC{"Pass or Defect?"}
  DEC -->|"Pass"| G1["GPIO Pass LED"]
  DEC -->|"Defect"| G2["GPIO Reject Relay"]
  PI -->|"Offline Queue"| SQL[("Local SQLite DB")]
  SQL -->|"Async Sync"| SRV["Central Django Sync API"]`,
          },
        ],
      },
      {
        id: "rpi-docs",
        name: "docs",
        path: "07-raspberry-pi-inspection/docs",
        nodeType: "folder",
        children: [
          {
            id: "rpi-workflow",
            name: "workflow.md",
            path: "07-raspberry-pi-inspection/docs/workflow.md",
            nodeType: "file",
            fileKind: "markdown",
            language: "markdown",
            content: `# Embedded Edge Process

1. **Systemd Boot:** Python service starts automatically on Raspberry Pi boot.
2. **Hardware Trigger:** Rising edge on GPIO input captures a still frame from Pi Camera.
3. **Edge Inference:** Lightweight OpenCV inspection evaluates dimensions/presence within tight CPU/memory bounds.
4. **Actuate & Sync:** Pulses sort relay immediately, records result in SQLite, and batches unsynced rows to Django when online.
`,
          },
          {
            id: "rpi-tech",
            name: "technology.json",
            path: "07-raspberry-pi-inspection/docs/technology.json",
            nodeType: "file",
            fileKind: "code",
            language: "json",
            content: `{
  "project": "Raspberry Pi Inspection System",
  "maturity": "Prototype",
  "hardware": ["Raspberry Pi 4B", "Pi Camera", "GPIO Relay Module"],
  "os": ["Linux / Raspberry Pi OS", "systemd"],
  "software": ["Python", "OpenCV", "SQLite", "Django Sync API"]
}`,
          },
        ],
      },
      {
        id: "rpi-src",
        name: "src",
        path: "07-raspberry-pi-inspection/src",
        nodeType: "folder",
        children: [
          {
            id: "rpi-code",
            name: "edge_station.py",
            path: "07-raspberry-pi-inspection/src/edge_station.py",
            nodeType: "file",
            fileKind: "code",
            language: "python",
            content: `import sqlite3
from datetime import datetime, timezone


def log_edge_result(db_path: str, part_code: str, passed: bool, latency_ms: float) -> None:
    """Buffer edge inspection verdict in SQLite for store-and-forward sync."""
    with sqlite3.connect(db_path) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS inspection_queue (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                part_code TEXT NOT NULL,
                passed INTEGER NOT NULL,
                latency_ms REAL NOT NULL,
                synced INTEGER NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL
            )
            """
        )
        conn.execute(
            """
            INSERT INTO inspection_queue (part_code, passed, latency_ms, created_at)
            VALUES (?, ?, ?, ?)
            """,
            (part_code, int(passed), round(latency_ms, 2), datetime.now(timezone.utc).isoformat()),
        )
        conn.commit()
`,
          },
        ],
      },
      {
        id: "rpi-assets",
        name: "assets",
        path: "07-raspberry-pi-inspection/assets",
        nodeType: "folder",
        children: [
          {
            id: "rpi-shot",
            name: "preview.svg",
            path: "07-raspberry-pi-inspection/assets/screenshots/preview.svg",
            nodeType: "file",
            fileKind: "image",
            imageUrl: "/projects_prn/rpi/preview.svg",
          },
          {
            id: "rpi-demo",
            name: "rpi-edge.demo",
            path: "07-raspberry-pi-inspection/assets/demo/rpi-edge.demo",
            nodeType: "file",
            fileKind: "demo",
            demoConfig: {
              title: "Raspberry Pi GPIO + OpenCV Station Demo",
              mode: "rpi",
              steps: [
                { label: "GPIO Trigger", detail: "IR sensor detected incoming unit on conveyor", metric: "Pin 17 HIGH" },
                { label: "PiCam Capture", detail: "640x480 frame buffered in RAM", metric: "18 ms" },
                { label: "OpenCV Check", detail: "Alignment & seal geometry passed tolerance", metric: "PASS" },
                { label: "SQLite + Sync", detail: "Queued locally & synced over LAN to Django", metric: "0 Lost" },
              ],
            },
          },
        ],
      },
      {
        id: "rpi-contrib",
        name: "CONTRIBUTION.md",
        path: "07-raspberry-pi-inspection/CONTRIBUTION.md",
        nodeType: "file",
        fileKind: "markdown",
        language: "markdown",
        content: `# My Development Contribution

- Configured headless **Linux / systemd** daemon startup and camera capture loop on Raspberry Pi.
- Built **SQLite store-and-forward buffering** and lightweight OpenCV inspection checks.
- Wired deterministic pass/reject signaling logic for physical hardware validation.
`,
      },
    ],
  },
  makeAdditionalTemplateProject(
    "08",
    "08-additional-project-08",
    "Additional Project 08",
    "Full-Stack Django & React Module",
    "service_module.py",
    `# Additional Project 08 — Ready to customize with your actual repository code
from dataclasses import dataclass


@dataclass
class PortfolioSlotConfig:
    slot_id: str = "08"
    status: str = "Customizable Template"
    stack: tuple[str, ...] = ("Python", "Django", "DRF", "React")


def describe_slot() -> dict:
    cfg = PortfolioSlotConfig()
    return {
        "slot": cfg.slot_id,
        "status": cfg.status,
        "stack": list(cfg.stack),
        "note": "Replace in src/data/projectsPart2.ts with your real Project 08 details.",
    }
`
  ),
  makeAdditionalTemplateProject(
    "09",
    "09-additional-project-09",
    "Additional Project 09",
    "Generative AI & RAG Pipeline",
    "rag_pipeline.py",
    `# Additional Project 09 — Ready to customize with your actual AI/RAG repository code
def retrieve_and_answer(query: str, chunks: list[str]) -> dict:
    """Minimal template showing grounded context retrieval."""
    matched = [c for c in chunks if any(w in c.lower() for w in query.lower().split())]
    return {
        "query": query,
        "matched_chunks": matched[:3],
        "note": "Update Project 09 in src/data/projectsPart2.ts with your real implementation.",
    }
`
  ),
  makeAdditionalTemplateProject(
    "10",
    "10-additional-project-10",
    "Additional Project 10",
    "MCP Tooling & Automation",
    "mcp_server_stub.py",
    `# Additional Project 10 — Ready to customize with your actual MCP / Automation code
def list_available_tools() -> list[dict[str, str]]:
    return [
        {"name": "inspect_status", "description": "Check live service telemetry"},
        {"name": "summarize_logs", "description": "Summarize recent audit events"},
    ]
`
  ),
];
