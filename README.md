# OPS RELAY: A Clearer Path to Team Knowledge

> **Track 3 – Knowledge Retrieval & Information Access**  
> Built for the Ontario Public Service (OPS) • Ministry of Public and Business Service Delivery and Procurement (MPBSDP)

---

## 📌 Executive Overview

In large government organizations like the Ontario Public Service (OPS), knowledge is fragmented across multiple silos: SharePoint libraries, Confluence spaces, Azure DevOps repos, and corporate intranet policies. Employees regularly lose days hunting for the latest directives, templates, or architecture diagrams.

**OPS RELAY** is a federated, role-based knowledge portal and conversational assistant. Rather than creating a redundant storage repository, OPS RELAY acts as an intelligent, single-pane lens that organizes and renders live authoritative sources based on role and team responsibilities.

### Key Tenets:
* **Zero Data Duplication:** Content remains in authoritative systems (SharePoint, Azure, Confluence). OPS RELAY indexes and federates access.
* **Role-Based Adaptation:** Dynamically transforms based on domain (Technical Engineering vs. Policy & Procurement).
* **Grounded Conversational Copilot:** Answers questions using verified citations with direct links to official directives. Clear boundary guardrails for unindexed or out-of-scope policies.
* **Continuous Improvement (Kaizen):** Built-in feedback loops allowing employees to flag outdated instructions directly for content owners.
* **Accessibility & Official Languages:** Designed to meet Ontario Digital Accessibility Standards (AODA / WCAG 2.1 AA) and the French Language Services Act (FLSA).

---

## 👥 Personas & Domain Tailoring

| Persona | Domain / Role | Pain Point Solved |
| :--- | :--- | :--- |
| **Alex Tremblay** | Senior Cloud & DevOps Specialist (Technical) | Instantly accesses Azure landing zones, container standards, and Git repos without 3 weeks of link hunting. |
| **Priya Sharma** | Senior Business & Policy Analyst (Policy / SOW) | Surfaces approved 2026 procurement thresholds and official briefing templates, preventing submission rejections. |
| **Marcus Vance** | Delivery Manager / Team Lead (Management) | Curates role-based starter packs, monitors onboarding velocity, and resolves knowledge gaps via the Kaizen queue. |

---

## 🚀 Tech Stack

* **Frontend:** React 19, Vite, Tailwind CSS
* **Icons:** Lucide React
* **Design Standards:** Ontario Design System palette, accessible high-contrast toggle, bilingual EN/FR support
* **Security & Auth Model:** Entra ID RBAC token pass-through simulation with FIPPA-compliant PII filtering

---

## 🛠️ Getting Started

### Prerequisites
* Node.js (v18+)
* npm (v9+)

### Installation

```bash
# Clone the repository
git clone https://github.com/Tanmaysavaj/ops-relay.git
cd ops-relay

# Install dependencies
npm install

# Start local development server
npm run dev
```

Visit `http://localhost:5173` to explore the interactive prototype.

---

## 📋 Available Scripts

* `npm run dev`: Starts the Vite development server with hot module replacement.
* `npm run build`: Compiles and bundles production-ready assets to `dist/`.
* `npm run preview`: Locally previews the production build.
