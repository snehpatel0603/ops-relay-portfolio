// Knowledge Retrieval Engine for OPS RELAY (MPBSDP)
// Simulates an intelligent conversational AI connected to SharePoint, Confluence, and Corporate Directives

export function queryKnowledgeEngine(userInput, currentPersona) {
  const query = userInput.toLowerCase().trim();

  // 1. Procurement, SOW, Purchasing, Thresholds (Priya / Procurement Story)
  if (
    query.includes('procure') || 
    query.includes('buy') || 
    query.includes('sow') || 
    query.includes('statement of work') || 
    query.includes('threshold') || 
    query.includes('50k') || 
    query.includes('25k') || 
    query.includes('100k') || 
    query.includes('vendor') || 
    query.includes('vor') || 
    query.includes('contract') || 
    query.includes('purchase')
  ) {
    if (query.includes('sole source') || query.includes('150k') || query.includes('exemption') || query.includes('non-competitive')) {
      return {
        answer: `Under the **OPS Centralized Procurement Directive**, non-competitive (sole-source) contracts exceeding **$100,000** require strict governance controls:\n\n1. A detailed **Business Case & Justification** must be submitted.\n2. Requires direct sign-off from the **Assistant Deputy Minister (ADM)** and formal approval by the **Deputy Minister**.\n3. Contracts over $250,000 require Treasury Board / Cabinet approval.\n\n⚠️ **Authority Limit:** This assistant cannot approve procurement exemptions. Please route your draft business case to the formal advisory desk.`,
        citations: [
          { title: 'Delegation of Financial Authority Directive (DFAD) — Schedule B', owner: 'Treasury Board Secretariat', reviewed: 'Oct 2026', url: 'https://insideops.ontario.ca/directives/dfad-2026' },
          { title: 'Sole-Source Exemption Request Form (2026 Edition)', owner: 'Supply Chain Ontario', reviewed: 'Nov 2026', url: 'https://ontariogov.sharepoint.com/sites/SupplyChain/SoleSource_2026.docx' }
        ],
        escalation: 'procurement-escalations@ontario.ca'
      };
    }

    return {
      answer: `Here are the rules under the **OPS Centralized Procurement Directive (revised October 2026)**:\n\n• **$0 to $25,000:** Requires **1 written quote**. Utilizing a Vendor of Record (VOR) is recommended. Approved by your **Manager**.\n• **$25,000 to $100,000:** Requires inviting a minimum of **three (3) written competitive bids** from pre-qualified vendors in the VOR catalog. Approved by your **Branch Director**.\n• **$100,000+:** Formal open competitive tender or Deputy Minister sole-source justification.\n\n**Next Steps:** You must use the official **2026 Standard Statement of Work (SOW) v3.1** without altering standard legal terms.`,
      citations: [
        { title: 'OPS Centralized Procurement Directive — Section 4.2 (Competitive Thresholds)', owner: 'Supply Chain Ontario', reviewed: 'Oct 15, 2026', url: 'https://insideops.ontario.ca/directives/procurement-2026' },
        { title: 'Standard Statement of Work (SOW) Template v3.1 (I&IT)', owner: 'Procurement Policy Branch', reviewed: 'Oct 28, 2026', url: 'https://ontariogov.sharepoint.com/sites/MPBSDP-DMO/Templates/SOW_2026.docx' },
        { title: 'Vendor of Record (VOR) Master List — Digital Services', owner: 'Supply Chain Ontario', reviewed: 'Nov 2026', url: 'https://insideops.ontario.ca/supply-chain/vor-master-list' }
      ]
    };
  }

  // 2. Azure, Cloud, Container Standards, Tagging (Alex Tech Story)
  if (
    query.includes('azure') || 
    query.includes('tag') || 
    query.includes('cloud') || 
    query.includes('container') || 
    query.includes('kubernetes') || 
    query.includes('aks') || 
    query.includes('devops') || 
    query.includes('repo') || 
    query.includes('git') || 
    query.includes('clone') || 
    query.includes('landing zone') || 
    query.includes('terraform')
  ) {
    return {
      answer: `According to the **Enterprise Architecture Review Board (ARB) Cloud Standards 2026** for MPBSDP:\n\n### Mandatory Azure Tagging Standards\nEvery cloud resource group and subscription must include 4 mandatory tags:\n1. \`Environment\`: (\`dev\`, \`staging\`, \`prod\`)\n2. \`CostCenter\`: (\`MPBSDP-CC-4810\`)\n3. \`DataClassification\`: (\`Protected-A\` or \`Protected-B\`)\n4. \`OwnerContact\`: (Valid OPS ministry distribution email)\n\n### Core Repository & Deployment\n• **Core Git Repo:** \`https://dev.azure.com/ontario-mpbsdp/EnterpriseDelivery/_git\`\n• **Protected B Landing Zone:** Multi-zone AKS clusters must utilize automated Entra ID RBAC tokens with zero persistent admin accounts.\n• **CI/CD Gate:** Code must pass automated SonarQube & container vulnerability scans before deployment.`,
      citations: [
        { title: 'Cloud Architecture & Multi-Zone Container Standards 2026', owner: 'Enterprise Architecture Review Board (ARB)', reviewed: 'Nov 12, 2026', url: 'https://confluence.ontario.ca/display/MPBSDP/Cloud+Architecture+2026' },
        { title: 'Digital Platforms Release Pipeline Guide v2.4', owner: 'Cloud Operations Branch', reviewed: 'Nov 19, 2026', url: 'https://dev.azure.com/ontario-mpbsdp/EnterpriseDelivery/_wiki' }
      ]
    };
  }

  // 3. Cyber Security TRA & Privacy Impact Assessment (PIA)
  if (
    query.includes('tra') || 
    query.includes('threat risk') || 
    query.includes('security') || 
    query.includes('pia') || 
    query.includes('privacy') || 
    query.includes('fippa') || 
    query.includes('clearance')
  ) {
    return {
      answer: `Prior to launching any new digital service or feature in MPBSDP, you must complete the **Cyber Security & Privacy Gate**:\n\n1. **Threat Risk Assessment (TRA):** Required for all workloads classified as Protected A or Protected B. Submit the TRA Intake Spreadsheet to the Cyber Security Operations Division (CSOD).\n2. **Privacy Impact Assessment (PIA):** Required under FIPPA if the application collects, stores, or processes any personally identifiable information (PII).\n3. **Timeline:** CSOD reviews take approximately 10 business days.\n\nDownload the official intake form from SharePoint below:`,
      citations: [
        { title: 'Cyber Security Threat Risk Assessment (TRA) Intake Spreadsheet', owner: 'Cyber Security Operations Division (CSOD)', reviewed: 'Oct 30, 2026', url: 'https://ontariogov.sharepoint.com/sites/CSOD/Assessments/TRA-2026.xlsx' },
        { title: 'OPS Privacy Impact Assessment (PIA) Workbook — FIPPA Compliance', owner: 'Ministry Privacy Office', reviewed: 'Sep 2026', url: 'https://insideops.ontario.ca/privacy/pia-guide' }
      ]
    };
  }

  // 4. Briefing Notes, Minister, Deputy Minister, Templates (Priya Story)
  if (
    query.includes('briefing') || 
    query.includes('mbn') || 
    query.includes('dmbn') || 
    query.includes('minister') || 
    query.includes('font') || 
    query.includes('template') || 
    query.includes('format') || 
    query.includes('margin') || 
    query.includes('cabinet')
  ) {
    return {
      answer: `Here are the official standards for **2026 Minister Briefing Notes (MBN)** and **Deputy Minister Briefing Notes (DMBN)**:\n\n• **Length:** Strictly **maximum 2 pages**. Any supplementary data must be attached as appendices.\n• **Typography:** **Arial 12 pt** with **1-inch (2.54 cm) margins** on all sides.\n• **Required Section Headings:**\n  1. \`ISSUE\` (1–2 sentences defining the decision needed)\n  2. \`BACKGROUND\` (Chronological context)\n  3. \`CURRENT STATUS & ANALYSIS\` (Options, risks, and stakeholder positions)\n  4. \`RECOMMENDATION / NEXT STEPS\`\n• **Sign-off:** Must be endorsed by your Branch Director and Assistant Deputy Minister (ADM).\n\nAlways use the canonical 2026 Word template linked below:`,
      citations: [
        { title: 'Approved Briefing Note Standards (MBN & DMBN 2026 Edition)', owner: 'Deputy Minister Office & Cabinet Liaison', reviewed: 'Nov 01, 2026', url: 'https://ontariogov.sharepoint.com/sites/MPBSDP-DMO/Templates/MBN_DMBN_2026.dotx' }
      ]
    };
  }

  // 5. Travel, Meals, Expenses
  if (
    query.includes('travel') || 
    query.includes('meal') || 
    query.includes('expense') || 
    query.includes('claim') || 
    query.includes('per diem') || 
    query.includes('mileage') || 
    query.includes('hotel')
  ) {
    return {
      answer: `Under the **Travel, Meal and Hospitality Expenses Directive (revised 2026)**:\n\n### Daily Meal Allowances (Per Diem — No Receipts Required)\n• **Breakfast:** $15.00 (if departing before 7:00 AM)\n• **Lunch:** $20.00\n• **Dinner:** $30.00 (if returning after 6:30 PM)\n• **Total Daily Maximum:** **$65.00**\n\n### Key Rules:\n• **Alcohol:** Alcoholic beverages are **never** reimbursable from public funds.\n• **Vehicle Mileage:** $0.43/km for standard government business travel in southern Ontario.\n• **Submission:** Submit claims in the WIN/Finance portal within 30 days of travel with approved manager pre-authorization.`,
      citations: [
        { title: 'Travel, Meal and Hospitality Expenses Directive (2026)', owner: 'Treasury Board Secretariat', reviewed: 'Sep 2026', url: 'https://insideops.ontario.ca/directives/travel-2026' },
        { title: 'Fillable Travel & Expense Claim Form (PDF)', owner: 'Ministry Finance Branch', reviewed: 'Sep 2026', url: 'https://insideops.ontario.ca/forms/travel-claim-2026.pdf' }
      ]
    };
  }

  // 6. Onboarding & Getting Started
  if (
    query.includes('onboard') || 
    query.includes('start') || 
    query.includes('join') || 
    query.includes('first day') || 
    query.includes('where do i begin') || 
    query.includes('help')
  ) {
    return {
      answer: `Welcome to **OPS RELAY**! As a member of **${currentPersona.ministry}**, here is how to get started on Day 1:\n\n1. **Your Role Collection:** You are assigned to the **${currentPersona.assignedRolePack}** pack. All essential links (SharePoint, Azure, Confluence, Intranet) are pinned to your home dashboard.\n2. **Onboarding Checklist:** Open the **Role Onboarding Checklist** on your home tab to complete your mandatory setup milestones.\n3. **Authoritative Templates:** Never use old copies saved in personal drives. Download verified 2026 templates directly from the Templates dock.\n4. **Ask Questions Anytime:** Type any policy, technical, or procedure question into this chat window to get grounded answers with official links.`,
      citations: [
        { title: 'OPS New Employee Onboarding Handbook 2026', owner: 'Centre for Public Service Leadership', reviewed: 'Oct 2026', url: 'https://insideops.ontario.ca/onboarding' },
        { title: 'MPBSDP Branch Team Directory & Playbook', owner: 'Enterprise Digital Platforms', reviewed: 'Nov 2026', url: 'https://confluence.ontario.ca/display/MPBSDP/Team+Playbook' }
      ]
    };
  }

  // 7. General fallback / Out of Bounds Handling
  return {
    answer: `I searched across approved **MPBSDP SharePoint libraries, corporate directives, and branch documentation** for: *"**${userInput}**"*\n\nBased on approved guidance, this topic is not documented in the current knowledge index.\n\n### Suggested Actions:\n• If you are looking for financial or policy approval, please contact the **Directorate Mailbox**.\n• If this procedure should be added to the team knowledge base, click **Flag Outdated / Missing** below to alert the branch content owner.`,
    citations: [
      { title: 'InsideOPS Master Directive Directory', owner: 'Treasury Board Secretariat', reviewed: 'Nov 2026', url: 'https://insideops.ontario.ca/directives' }
    ],
    escalation: 'mpbsdp-knowledge@ontario.ca'
  };
}
