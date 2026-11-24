// Mock Data for OPS RELAY Prototype (Ontario Public Service - MPBSDP)

export const PERSONAS = {
  alex: {
    id: 'alex',
    teamId: 'cloud',  
    isManager: false, 
    name: 'Alex Tremblay',
    role: 'Senior Cloud & DevOps Specialist',
    ministry: 'Ministry of Public and Business Service Delivery and Procurement (MPBSDP)',
    branch: 'Enterprise Digital Platforms Branch',
    level: 'Technical Specialist (IT3)',
    avatar: 'AT',
    personaType: 'technical',
    assignedRolePack: 'Cloud & Infrastructure Engineering',
    userStory: {
      tag: 'User Story: The Technical Hire',
      asA: 'Newly onboarded Cloud & DevOps Engineer',
      iWant: 'Instant access to my team’s Azure landing zones, Git repositories, and architecture standards on Day 1',
      soThat: 'I can deploy my first code commit in 2 days instead of spending 3 weeks hunting down links and waiting for access.',
      frictionSolved: 'Eliminates 3 weeks of chasing technical links scattered across Azure, Confluence, and old Teams messages.'
    },
    onboardingProgress: 85,
    onboardingTasks: [
      { id: 1, text: 'Configure Azure DevOps CLI & Entra ID RBAC token', done: true, source: 'Azure DevOps' },
      { id: 2, text: 'Clone core repository and verify local Docker container build', done: true, source: 'Git' },
      { id: 3, text: 'Review Branch Architecture & Multi-Zone Container Standards', done: true, source: 'Confluence' },
      { id: 4, text: 'Complete Cyber Security Threat Risk Assessment (TRA) checklist', done: false, source: 'SharePoint' }
    ],
    technicalWorkspaces: [
      {
        name: 'Azure Dev/Test Subscription',
        desc: 'Protected B landing zone for containerized microservices',
        tier: 'Dev / Staging',
        status: 'Active',
        url: 'https://portal.azure.com/#@ontariogov'
      },
      {
        name: 'Enterprise Git Repositories',
        desc: 'mpbsdp-digital-platform / core-services',
        tier: 'GitHub Enterprise',
        status: 'Repo Access OK',
        url: 'https://dev.azure.com/ontario-mpbsdp/EnterpriseDelivery/_git'
      },
      {
        name: 'Kubernetes Cluster Console',
        desc: 'AKS multi-zone cluster staging environment',
        tier: 'Infrastructure',
        status: 'Online',
        url: 'https://portal.azure.com'
      }
    ]
  },
  priya: {
    id: 'priya',
    teamId: 'policy', 
    isManager: false,
    name: 'Priya Sharma',
    role: 'Senior Business & Policy Analyst',
    ministry: 'Ministry of Public and Business Service Delivery and Procurement (MPBSDP)',
    branch: 'I&IT Strategy, Governance & Procurement',
    level: 'Senior Policy Advisor (P4)',
    avatar: 'PS',
    personaType: 'policy',
    assignedRolePack: 'Procurement & Governance Lead',
    userStory: {
      tag: 'User Story: Policy & Procurement Lead',
      asA: 'Senior Policy & Governance Analyst',
      iWant: 'Direct access to the approved 2026 procurement thresholds, SOW templates, and Minister Briefing Note standards',
      soThat: 'My briefing notes and vendor contracts comply with ministry directives and avoid rejection due to outdated formatting.',
      frictionSolved: 'Stops employees from using stale Word templates from 2021 saved on their C-Drive; 100% authoritative.'
    },
    onboardingProgress: 100,
    onboardingTasks: [
      { id: 1, text: 'Review 2026 OPS Procurement Directive threshold changes', done: true, source: 'Corporate Intranet' },
      { id: 2, text: 'Verify Vendor of Record (VOR) Digital Services list for Q4 renewals', done: true, source: 'InsideOPS' },
      { id: 3, text: 'Download official 2026 Deputy Minister Briefing Note template', done: true, source: 'SharePoint' }
    ],
    procurementRulesSummary: [
      { threshold: '$0 - $25,000', requirement: '1 written quote / VOR preferred', approval: 'Manager sign-off' },
      { threshold: '$25,000 - $100,000', requirement: 'Minimum 3 competitive bids from VOR', approval: 'Branch Director sign-off' },
      { threshold: '$100,000+', requirement: 'Formal RFP or Deputy Minister Sole-Source approval', approval: 'ADM / DM / Cabinet Office' }
    ]
  },
  marcus: {
    id: 'marcus',
    teamId: null,     
    isManager: true, 
    name: 'Marcus Vance',
    role: 'Delivery Manager / Team Lead',
    ministry: 'Ministry of Public and Business Service Delivery and Procurement (MPBSDP)',
    branch: 'Enterprise Digital Platforms Branch',
    level: 'Management (M10)',
    avatar: 'MV',
    personaType: 'management',
    userStory: {
      tag: 'User Story: The Team Lead & Curator',
      asA: 'Delivery Manager',
      iWant: 'To assemble role-based knowledge packages by linking existing SharePoint and Confluence spaces',
      soThat: 'Every new technical specialist or policy analyst receives an authoritative starter pack on Day 1 without manual emailing.',
      frictionSolved: 'Eliminates 18.5 hours/week of management hand-holding and broken link troubleshooting.'
    },
    teamSize: 14,
    activeOnboarding: 3,
    flaggedIssues: 2,
    unresolvedQueries: 3
  }
};

export const FEDERATED_SOURCES = [
  // Technical Sources for Alex
  {
    id: 'res-1',
    title: 'Cloud Architecture & Multi-Zone Container Standards 2026',
    teamIds: ['cloud'], 
    content: 'Every Azure resource group and subscription must have 4 mandatory tags: **Environment** (dev, staging or prod), **CostCenter** (MPBSDP-CC-4810), **DataClassification** (Protected-A or Protected-B) and **OwnerContact** (a valid ministry distribution email). Protected B landing zone: multi-zone AKS clusters must use automated Entra ID RBAC tokens with no persistent admin accounts. All code must pass SonarQube and container vulnerability scans before deployment.',
    system: 'Confluence',
    systemColor: 'bg-blue-600',
    category: 'Architecture & Infrastructure',
    targetPersona: 'technical',
    roles: ['Cloud & Infrastructure Engineering'],
    ownerBranch: 'Enterprise Architecture Review Board (ARB)',
    ownerContact: 'arb-standards@ontario.ca',
    lastReviewed: 'Nov 12, 2026',
    sensitivityLabel: 'Protected A',
    authoritative: true,
    url: 'https://confluence.ontario.ca/display/MPBSDP/Cloud+Architecture+2026',
    description: 'Mandatory Azure Landing Zone topologies, cluster hardening, and CI/CD zero-trust policies for MPBSDP microservices.'
  },
  {
    id: 'res-2',
    title: 'Digital Platform Repositories & Release Pipelines',
    teamIds: ['cloud'],
    content: 'The core git repository is at https://dev.azure.com/ontario-mpbsdp/EnterpriseDelivery/_git (clone it from Azure DevOps). It holds Terraform and Bicep modules, automated build pipelines and container registry access. Releases go through the CI/CD pipeline and must pass the SonarQube and container scan gates before deployment. For access problems contact cloud-devops@ontario.ca.', 
    system: 'Azure DevOps',
    systemColor: 'bg-sky-600',
    category: 'Development & Code',
    targetPersona: 'technical',
    roles: ['Cloud & Infrastructure Engineering'],
    ownerBranch: 'Cloud Operations & Delivery',
    ownerContact: 'cloud-devops@ontario.ca',
    lastReviewed: 'Nov 19, 2026',
    sensitivityLabel: 'Protected B',
    authoritative: true,
    url: 'https://dev.azure.com/ontario-mpbsdp/EnterpriseDelivery/_git',
    description: 'Central git repositories, Terraform/Bicep modules, automated build pipelines, and container registry access.'
  },
  {
    id: 'res-3',
    title: 'Cyber Security Threat Risk Assessment (TRA) & PIA Sign-Off',
    teamIds: ['cloud', 'policy'],
    content: 'Before launching any new digital service or feature you must complete the Cyber Security and Privacy Gate. A **Threat Risk Assessment (TRA)** is required for all Protected A and Protected B workloads: submit the TRA intake spreadsheet to the Cyber Security Operations Division (CSOD). A **Privacy Impact Assessment (PIA)** is required under FIPPA if the application collects, stores or processes personal information. CSOD reviews take about 10 business days.',
    system: 'SharePoint',
    systemColor: 'bg-teal-700',
    category: 'Security & Privacy',
    targetPersona: 'technical',
    roles: ['Cloud & Infrastructure Engineering', 'Procurement & Governance Lead'],
    ownerBranch: 'Cyber Security Operations Division (CSOD)',
    ownerContact: 'cybersecurity@ontario.ca',
    lastReviewed: 'Oct 30, 2026',
    sensitivityLabel: 'Protected B',
    authoritative: true,
    url: 'https://ontariogov.sharepoint.com/sites/CSOD/Assessments/TRA-2026-MPBSDP.docx',
    description: 'Security clearance checklist, vulnerability scanning gates, and Privacy Impact Assessment requirements.'
  },
  {
    id: 'res-3b',
    title: 'API Design & Integration Gateway Specifications',
    teamIds: ['cloud'],
content: 'Public service APIs must follow RESTful conventions, use OAuth2 bearer tokens for authentication, and respect the rate-limiting rules set by the Digital Integration Office. All APIs are published through the integration gateway. Contact api-governance@ontario.ca for gateway onboarding or exceptions.',
    system: 'Confluence',
    systemColor: 'bg-blue-600',
    category: 'Architecture & Infrastructure',
    targetPersona: 'technical',
    roles: ['Cloud & Infrastructure Engineering'],
    ownerBranch: 'Digital Integration Office',
    ownerContact: 'api-governance@ontario.ca',
    lastReviewed: 'Nov 04, 2026',
    sensitivityLabel: 'Protected A',
    authoritative: true,
    url: 'https://confluence.ontario.ca/display/DIO/API+Gateway+Specs',
    description: 'RESTful API conventions, OAuth2 bearer token standards, and rate-limiting rules for public service endpoints.'
  },

  // Policy & Governance Sources for Priya
  {
    id: 'res-4',
    title: 'OPS Centralized Procurement Directive (Oct 2026 Revision)',
    teamIds: ['policy', 'cloud'],
    content: 'Procurement thresholds for buying goods or services: **$0 to $25,000** needs 1 written quote (a Vendor of Record is recommended), approved by your Manager. **$25,000 to $100,000** needs at least 3 written competitive bids from pre-qualified VOR vendors, approved by the Branch Director. **Over $100,000** requires a formal open tender or Deputy Minister sole-source justification. Use the 2026 Standard Statement of Work (SOW) v3.1 without changing the legal terms. Sole-source (non-competitive) contracts over $100,000 need a business case, ADM sign-off and Deputy Minister approval; over $250,000 needs Treasury Board approval.',
    system: 'Corporate Intranet',
    systemColor: 'bg-indigo-700',
    category: 'Procurement & Directives',
    targetPersona: 'policy',
    roles: ['Procurement & Governance Lead', 'Cloud & Infrastructure Engineering'],
    ownerBranch: 'Supply Chain Ontario & Procurement Policy Branch',
    ownerContact: 'procurement-policy@ontario.ca',
    lastReviewed: 'Oct 15, 2026',
    sensitivityLabel: 'Public / Unclassified',
    authoritative: true,
    url: 'https://insideops.ontario.ca/directives/procurement-2026',
    description: 'Threshold rules ($0-$25K, $25K-$100K, $100K+), mandatory VOR use, and delegation of financial authority limits.'
  },
  {
    id: 'res-5',
    title: 'Approved Briefing Note Standards (MBN & DMBN 2026)',
    teamIds: ['policy'],
content: 'Minister and Deputy Minister Briefing Notes (MBN and DMBN) are a **maximum of 2 pages**, in **Arial 12 pt** with **1-inch margins** on all sides. Required headings in order: ISSUE, BACKGROUND, CURRENT STATUS & ANALYSIS, RECOMMENDATION / NEXT STEPS. Supplementary data goes in appendices. The note must be endorsed by the Branch Director and the ADM. Always use the 2026 Word template, never an older saved copy.',
    system: 'SharePoint',
    systemColor: 'bg-teal-700',
    category: 'Briefings & Governance',
    targetPersona: 'policy',
    roles: ['Procurement & Governance Lead'],
    ownerBranch: 'Deputy Minister Office & Cabinet Liaison',
    ownerContact: 'dmo-liaison@ontario.ca',
    lastReviewed: 'Nov 01, 2026',
    sensitivityLabel: 'Protected A',
    authoritative: true,
    url: 'https://ontariogov.sharepoint.com/sites/MPBSDP-DMO/Templates/MBN_DMBN_2026.dotx',
    description: 'Mandatory templates with strict 2-page formatting, required headings, and font specifications for ministerial review.'
  },
  {
    id: 'res-6',
    title: 'Vendor of Record (VOR) IT Consulting & Software Catalog',
    teamIds: ['policy'],
    content: 'The Vendor of Record (VOR) master list contains pre-qualified vendors for software licences, cloud integration partners and technical contractors across Ontario ministries. Use it when buying or purchasing IT services. Purchases from $25,000 to $100,000 must invite 3 bids from VOR vendors. For questions or to request a vendor be added, contact vor-support@ontario.ca.',
    system: 'Corporate Intranet',
    systemColor: 'bg-indigo-700',
    category: 'Procurement & Directives',
    targetPersona: 'policy',
    roles: ['Procurement & Governance Lead'],
    ownerBranch: 'Supply Chain Ontario',
    ownerContact: 'vor-support@ontario.ca',
    lastReviewed: 'Nov 05, 2026',
    sensitivityLabel: 'Unclassified',
    authoritative: true,
    url: 'https://insideops.ontario.ca/supply-chain/vor-master-list',
    description: 'Pre-qualified vendor lists for software licenses, cloud integration partners, and technical contractors across Ontario ministries.'
  },
  {
    id: 'res-7',
    title: 'Travel, Meal and Hospitality Expenses Directive',
    teamIds: ['policy'],
    content: 'Daily meal allowances (per diem, no receipts needed): **breakfast $15** (if leaving before 7:00 AM), **lunch $20**, **dinner $30** (if returning after 6:30 PM), for a **maximum of $65 per day**. Alcohol is never reimbursable. Vehicle mileage is **$0.43/km** for government business travel in southern Ontario. Submit expense claims in the WIN/Finance portal within 30 days of travel, with manager pre-approval.',
    system: 'Corporate Intranet',
    systemColor: 'bg-indigo-700',
    category: 'Procurement & Directives',
    targetPersona: 'policy',
    roles: ['Procurement & Governance Lead'],
    ownerBranch: 'Treasury Board Secretariat',
    ownerContact: 'tbs-policy@ontario.ca',
    lastReviewed: 'Sep 2026',
    sensitivityLabel: 'Public / Unclassified',
    authoritative: true,
    url: 'https://insideops.ontario.ca/directives/travel-2026',
    description: 'Approved reimbursement rules, per-diem allowances, and advance approval thresholds for ministry employees.'
  }
];

export const AUTHORITATIVE_TEMPLATES = [
  {
    id: 'tmpl-1',
    name: '2026 Minister Briefing Note (MBN)',
    version: 'v4.2 (2026)',
    owner: 'Cabinet Office / DMO',
    format: 'DOTX',
    forRole: 'policy',
    reviewed: 'Nov 2026',
    url: '#'
  },
  {
    id: 'tmpl-2',
    name: 'Standard Statement of Work (SOW)',
    version: 'v3.1 (2026)',
    owner: 'Supply Chain Ontario',
    format: 'DOCX',
    forRole: 'policy',
    reviewed: 'Oct 2026',
    url: '#'
  },
  {
    id: 'tmpl-3',
    name: 'Threat Risk Assessment (TRA) Intake',
    version: 'v2.8 (2026)',
    owner: 'Cyber Security Operations',
    format: 'XLSX',
    forRole: 'technical',
    reviewed: 'Nov 2026',
    url: '#'
  },
  {
    id: 'tmpl-4',
    name: 'Azure Terraform Landing Zone Baseline',
    version: 'v1.4 (2026)',
    owner: 'Enterprise Architecture',
    format: 'ZIP / HCL',
    forRole: 'technical',
    reviewed: 'Nov 2026',
    url: '#'
  }
];

export const PRESET_QUERIES = [
  {
    id: 'q1',
    title: 'Procurement Under $50K',
    query: 'What is the procurement approval process for software under $50K, and where is the latest SOW form?',
    answer: 'Software purchases between **$25,000 and $100,000** require inviting a minimum of **three written competitive bids** from the mandatory Vendor of Record (VOR) catalog.\n\nApproval is required from your **Branch Director** prior to contract signing. Use the official 2026 Standard SOW template linked below.',
    citations: [
      { title: 'OPS Procurement Directive — Section 4.2 (Competitive Thresholds)', owner: 'Supply Chain Ontario', reviewed: 'Oct 2026', url: 'https://insideops.ontario.ca/directives/procurement-2026' },
      { title: 'Standard Statement of Work (SOW) Template v3.1', owner: 'Procurement Policy Branch', reviewed: 'Oct 2026', url: 'https://ontariogov.sharepoint.com/sites/MPBSDP-DMO/Templates/SOW_2026.docx' }
    ]
  },
  {
    id: 'q2',
    title: 'Azure Tagging Standards',
    query: 'Where are our mandatory Azure cloud tagging standards?',
    answer: 'Every cloud resource group requires 4 mandatory tags:\n• `Environment` (e.g. dev, staging, prod)\n• `CostCenter` (e.g. MPBSDP-CC-4810)\n• `DataClassification` (Protected-A or Protected-B)\n• `OwnerContact` (branch distribution email)',
    citations: [
      { title: 'Cloud Architecture & Multi-Zone Container Standards 2026', owner: 'Enterprise Architecture Board', reviewed: 'Nov 2026', url: 'https://confluence.ontario.ca/display/MPBSDP/Cloud+Architecture+2026' }
    ]
  },
  {
    id: 'q3',
    title: 'Sole-Source Over $150K',
    query: 'Can this assistant approve an urgent sole-source vendor contract for $160K?',
    isEscalation: true,
    answer: 'Non-competitive contracts over **$100,000** require an approved Business Case and direct sign-off from the **Deputy Minister**.\n\nThis assistant cannot grant financial approvals. Please route this request to the formal advisory mailbox below.',
    citations: [
      { title: 'Delegation of Financial Authority Directive (DFAD)', owner: 'Treasury Board Secretariat', reviewed: 'Sep 2026', url: 'https://insideops.ontario.ca/directives/dfad-2026' }
    ],
    escalationContact: 'procurement-escalations@ontario.ca'
  }
];

export const KAIZEN_QUEUE = [
  {
    id: 'kz-1',
    title: 'Broken Azure Container Registry URL in Cloud Standards',
    reportedBy: 'Alex Tremblay',
    reportedTime: '2 hours ago',
    source: 'Confluence (Cloud Architecture 2026)',
    status: 'Pending Review',
    severity: 'Medium',
    mudaType: 'Broken Link',
    details: 'The internal artifact registry URL points to a decommissioned tenant.'
  },
  {
    id: 'kz-2',
    title: 'Conflict in Meals Per-Diem Rate in Travel Form',
    reportedBy: 'Priya Sharma',
    reportedTime: '1 day ago',
    source: 'Intranet (Travel Directive)',
    status: 'Pending Review',
    severity: 'High',
    mudaType: 'Outdated Rate',
    details: 'Old form displays $55/day instead of updated $65/day approved rate.'
  },
  {
    id: 'kz-3',
    title: 'Unresolved Query: Transfer Payment Ontario API Specs',
    reportedBy: 'System Escalation',
    reportedTime: '3 hours ago',
    source: 'AI Query Gap (3 analysts asked)',
    status: 'Unresolved Gap',
    severity: 'High',
    mudaType: 'Missing Guidance',
    details: 'Documentation for TPON API endpoints has not yet been indexed.'
  }
];

export const TEAM_MEMBERS = [
  { id: 'tm-1', name: 'Alex Tremblay', role: 'Cloud & DevOps Specialist', pack: 'Cloud & Infrastructure', status: 'Onboarding (85%)', joined: 'Nov 17, 2026' },
  { id: 'tm-2', name: 'Priya Sharma', role: 'Sr. Business & Policy Analyst', pack: 'Procurement & Governance', status: 'Active (100%)', joined: 'Jan 14, 2025' },
  { id: 'tm-3', name: 'David Chen', role: 'I&IT Policy Co-op Student', pack: 'Procurement & Governance', status: 'Onboarding (40%)', joined: 'Nov 20, 2026' },
  { id: 'tm-4', name: 'Nadia El-Khoury', role: 'Solutions Architect', pack: 'Cloud & Infrastructure', status: 'Active (100%)', joined: 'Aug 10, 2024' },
  { id: 'tm-5', name: 'Jordan Miller', role: 'Product Manager (ServiceOntario)', pack: 'Product Delivery', status: 'Active (100%)', joined: 'Mar 22, 2025' }
];

export const TASKS = [
  { id: 't1', title: 'Complete TRA checklist', assigneeId: 'alex',  teamId: 'cloud',  status: 'todo', due: 'Dec 1, 2026' },
  { id: 't2', title: 'Review VOR renewals',    assigneeId: 'priya', teamId: 'policy', status: 'todo', due: 'Dec 5, 2026' },
];
