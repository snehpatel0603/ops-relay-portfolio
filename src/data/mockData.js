// Mock Data for OPS RELAY Prototype (Ontario Public Service - MPBSDP)

export const PERSONAS = {
  alex: {
    id: 'alex',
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
