# OPS RELAY: A Clearer Path to Team Knowledge

> **Track 3 – Knowledge Retrieval & Information Access**  

---

## 📌 Executive Overview

In large government organizations like the Ontario Public Service (OPS), knowledge is fragmented across multiple silos: SharePoint libraries, Confluence spaces, Azure DevOps repos, and corporate intranet policies. Employees regularly lose days hunting for the latest directives, templates, or architecture diagrams.

**OPS RELAY** is a prototype for team onboarding and knowledge sharing. Employees can find document links, work through onboarding checklists, and ask the assistant about resources available to their team.

### Team workflows

* **Onboarding.** Managers can add or offboard team members, change their team, mark onboarding complete, and send an in-app reminder. Transfers keep the employee’s checklist and reminder history and update which team documents they see.
* **Team documents.** Managers can share a source link with all teams or select specific teams. Employees see the links shared with their team in their work hub and assistant.
* **Team analytics.** Managers can filter by team to review onboarding completion, outstanding follow-ups, reminder history, and document coverage.
* **Copilot.** Open the floating bird to search your team documents, get links to matching sources, or check onboarding progress from any page.

The demo stores team members, onboarding progress, reminders, and document sharing settings in the current browser. Sharing controls which links appear in the demo. The source systems manage their own permissions.

---

## 👥 Demo roles

| Person | Role | What to explore |
| :--- | :--- | :--- |
| **Sneh Patel** | Technical Manager | Manage team members, send onboarding reminders, share documents, and review analytics. |
| **Tanmay Savaj** | Data Analyst | Find data catalog, dataset quality, and Power BI resources in Data & Analytics. |
| **Hardik Arora** | Software Developer | Find local setup, pull request review, and release resources in Software Development. |
| **Maya Chen** | Issues Officer | Practise an afternoon media scan, prepare a housebook note, and draft a petition response in Issues Management. |

In Maya’s view, open **Ask OPS Relay** and enter **What should I flag in the afternoon media scan?** The answer links to a sample guide. The Issues Management library also includes a housebook note guide and a petition response template. These examples use fictional workflows for practice.

The shared **AODA Accessibility Guide** includes checklists for web pages and documents, plus links to Ontario’s accessibility guidance. Open it from Team Documents or ask **Where can I find the AODA accessibility guide?** in Ask OPS Relay.

---

## 🚀 Tech Stack

* **Frontend:** React 19, Vite, Tailwind CSS
* **Icons:** Lucide React
* **Design Standards:** Ontario Design System palette, keyboard navigation, and EN/FR controls
* **Demo access:** Switch between the manager and active employee views in the app.

---

## 🛠️ Getting Started

### Prerequisites
* Node.js 20.19+ on the Node.js 20 line, or Node.js 22.12+
* npm (v9+)

### Installation

```bash
# Clone the repository
git clone https://github.com/snehpatel0603/ops-relay-portfolio.git
cd ops-relay-portfolio

# Install dependencies
npm ci

# Start local development server
npm run dev
```

Visit `http://localhost:5173` to explore the interactive prototype.

---

## 📋 Available Scripts

* `npm run dev`: Starts the Vite development server with hot module replacement.
* `npm run build`: Compiles and bundles production-ready assets to `dist/`.
* `npm run build:portfolio` builds the app for `/ops-relay/` and writes the result to `dist/`.
* `npm run lint`: Runs fast Oxlint code quality verification.
* `npm run preview`: Locally previews the production build.

---

## 🚀 CI/CD & Deployment

### Portfolio deployment on Netlify

Run `npm ci` and `npm run build:portfolio` from this repository. In the portfolio repository, place the contents of `dist/` in `ops-relay/` inside the Netlify publish directory. Netlify serves `ops-relay/index.html` and its assets at `/ops-relay/`.

### Automated Branch Protection (GitHub Actions)
A GitHub Actions workflow (`.github/workflows/ci.yml`) runs on every push and pull request to `main` and `development`:
* **Linting:** Enforces zero code-quality errors via Oxlint.
* **Build Verification:** Executes `vite build` to guarantee bundle integrity.
* **Protection Gate:** Prevents broken code from merging into `main` and impacting the live production environment.

