import { ACCESSIBILITY_FAQS, ACCESSIBILITY_GUIDE } from './accessibilityGuide';

const ministry = 'Ministry of Public and Business Service Delivery and Procurement (MPBSDP)';
const branch = 'Enterprise Digital Platforms Branch';
const issuesManagement = 'Issues Management';
const issuesGuideBase = `${import.meta.env?.BASE_URL ?? '/'}guides/issues-management/`;

export const PERSONAS = {
  manager: {
    id: 'manager',
    name: 'Sneh Patel',
    role: 'Technical Manager',
    avatar: 'SP',
    ministry,
    branch,
    personaType: 'management'
  },
  dataAnalyst: {
    id: 'data-analyst',
    name: 'Tanmay Savaj',
    role: 'Data Analyst',
    avatar: 'TS',
    ministry,
    branch,
    personaType: 'employee',
    teamId: 'data',
    onboardingTasks: [
      { id: 1, text: 'Confirm access to the analytics workspace', done: true, source: 'Power BI' },
      { id: 2, text: 'Review the data catalog and find your team datasets', done: true, source: 'Microsoft Purview' },
      { id: 3, text: 'Validate a sample dataset using the quality checklist', done: false, source: 'Team documents' },
      { id: 4, text: 'Publish a draft dashboard in the test workspace', done: false, source: 'Power BI' }
    ]
  },
  hardik: {
    id: 'hardik',
    name: 'Hardik Arora',
    role: 'Software Developer',
    avatar: 'HA',
    ministry,
    branch,
    personaType: 'employee',
    teamId: 'engineering',
    onboardingTasks: [
      { id: 1, text: 'Confirm access to the project repository', done: true, source: 'GitHub' },
      { id: 2, text: 'Install dependencies and run the app locally', done: true, source: 'Team documents' },
      { id: 3, text: 'Open a test pull request and review the CI checks', done: true, source: 'GitHub' },
      { id: 4, text: 'Walk through the release checklist with a teammate', done: true, source: 'Team documents' }
    ]
  },
  maya: {
    id: 'maya',
    name: 'Maya Chen',
    role: 'Issues Officer',
    avatar: 'MC',
    ministry,
    branch: issuesManagement,
    personaType: 'employee',
    teamId: 'issues',
    onboardingTasks: [
      { id: 1, text: 'Confirm access to the team workspace', done: true, source: 'Team workspace' },
      { id: 2, text: 'Run a practice media scan and file a sample clipping', done: false, source: 'Media Scan and Clipping Guide' },
      { id: 3, text: 'Draft a housebook note and identify its program lead', done: false, source: 'Housebook Note Guide' },
      { id: 4, text: 'Prepare a sample petition response for review', done: false, source: 'Petition Response Template and Guide' }
    ]
  }
};

export const TEAMS = [
  { id: PERSONAS.dataAnalyst.teamId, name: 'Data & Analytics', defaultRole: PERSONAS.dataAnalyst.role },
  { id: PERSONAS.hardik.teamId, name: 'Software Development', defaultRole: PERSONAS.hardik.role },
  { id: PERSONAS.maya.teamId, name: issuesManagement, defaultRole: PERSONAS.maya.role }
];

export const FEDERATED_SOURCES = [
  ACCESSIBILITY_GUIDE,
  {
    id: 'issues-media-clippings',
    title: 'Media Scan and Clipping Guide',
    system: 'Sample guide',
    systemColor: 'bg-teal-700',
    category: 'Media Monitoring',
    teamIds: ['issues'],
    ownerBranch: issuesManagement,
    sensitivityLabel: 'Public',
    url: `${issuesGuideBase}media-clippings.html`,
    description: 'Practice choosing tools for online news, TV and radio, and social media. Learn which coverage to flag, what to record, and where to file and distribute the clipping digest.'
  },
  {
    id: 'issues-housebook-notes',
    title: 'Housebook Note Guide',
    system: 'Sample guide',
    systemColor: 'bg-teal-700',
    category: 'Housebook Notes',
    teamIds: ['issues'],
    ownerBranch: issuesManagement,
    sensitivityLabel: 'Public',
    url: `${issuesGuideBase}housebook-notes.html`,
    description: 'Prepare a housebook (House Book) briefing note from verified facts. Find the program-area lead, collect and reconcile input, and route the draft for review before filing the approved version.'
  },
  {
    id: 'issues-petition-responses',
    title: 'Petition Response Template and Guide',
    system: 'Sample guide',
    systemColor: 'bg-teal-700',
    category: 'Petition Responses',
    teamIds: ['issues'],
    ownerBranch: issuesManagement,
    sensitivityLabel: 'Public',
    url: `${issuesGuideBase}petition-responses.html`,
    description: 'Use an example response template, confirm ownership and deadline, prepare a draft, obtain clearance, and record the submission and receipt.'
  },
  {
    id: 'spec-issues-housebook',
    title: 'Housebook Note Structure & Tone Spec',
    system: 'GitHub Spec Kit',
    systemColor: 'bg-violet-700',
    category: 'Spec Kit & Skills',
    kind: 'spec-kit',
    specRole: 'Issues Writer',
    teamIds: ['issues'],
    ownerBranch: issuesManagement,
    lastReviewed: 'Dec 1, 2026',
    sensitivityLabel: 'Public',
    url: `${issuesGuideBase}housebook-notes.html`,
    description: 'Standardize key messages, verified facts, and anticipated questions when drafting a Housebook note with Copilot before routing to the program-area lead.',
    skillPrompt: 'Follow the Housebook Note Structure Spec: draft neutral, factual key messages with plain-language bullets, cite only verified program-area facts, and flag any missing owner or deadline for review.'
  },
  {
    id: 'spec-issues-fippa',
    title: 'Media Scan & Verification Skill',
    system: 'GitHub Spec Kit',
    systemColor: 'bg-violet-700',
    category: 'Spec Kit & Skills',
    kind: 'spec-kit',
    specRole: 'Issues Reviewer / RAI',
    teamIds: ['issues'],
    ownerBranch: issuesManagement,
    lastReviewed: 'Dec 1, 2026',
    sensitivityLabel: 'Public',
    url: `${issuesGuideBase}media-clippings.html`,
    description: 'Check media scan summaries for source accuracy, material changes since morning scan, and FIPPA-safe handling before distributing the digest.',
    skillPrompt: 'Apply the Media Scan & Verification Skill: summarize only what changed and why it matters, link directly to the original source, and verify no personal or unverified claims are included under FIPPA.'
  },
  {
    id: 'data-catalog',
    title: 'Find Datasets in the Data Catalog',
    system: 'Microsoft Learn',
    systemColor: 'bg-blue-700',
    category: 'Data Access',
    teamIds: ['data'],
    ownerBranch: 'Data & Analytics',
    lastReviewed: 'Nov 18, 2026',
    sensitivityLabel: 'Public',
    url: 'https://learn.microsoft.com/en-us/purview/data-map-search',
    description: 'Search for datasets in Microsoft Purview, check their owners and classifications, and identify the appropriate data source before requesting access.'
  },
  {
    id: 'dataset-quality',
    title: 'Dataset Quality Checklist',
    system: 'Microsoft Learn',
    systemColor: 'bg-blue-700',
    category: 'Data Quality',
    teamIds: ['data'],
    ownerBranch: 'Data & Analytics',
    lastReviewed: 'Nov 20, 2026',
    sensitivityLabel: 'Public',
    url: 'https://learn.microsoft.com/en-us/power-query/data-profiling-tools',
    description: 'Use Power Query profiling to check for missing values, errors, and unexpected distributions before publishing a dataset.'
  },
  {
    id: 'power-bi-report',
    title: 'Build and Publish a Power BI Report',
    system: 'Microsoft Learn',
    systemColor: 'bg-blue-700',
    category: 'Reporting',
    teamIds: ['data'],
    ownerBranch: 'Data & Analytics',
    lastReviewed: 'Nov 21, 2026',
    sensitivityLabel: 'Public',
    url: 'https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview',
    description: 'Connect your data in Power BI Desktop, build report visuals, and publish the report to the appropriate workspace.'
  },
  {
    id: 'local-development',
    title: 'Local Development Setup for OPS Relay',
    system: 'GitHub',
    systemColor: 'bg-slate-800',
    category: 'Development Setup',
    teamIds: ['engineering'],
    ownerBranch: 'Software Development',
    lastReviewed: 'Nov 21, 2026',
    sensitivityLabel: 'Public',
    url: 'https://github.com/Tanmaysavaj/ops-relay/tree/development#readme',
    description: 'Set up Node.js and npm, install the project dependencies, start the Vite development server, and run lint and build checks.'
  },
  {
    id: 'pull-request',
    title: 'Pull Request and Code Review Guide',
    system: 'GitHub Docs',
    systemColor: 'bg-slate-800',
    category: 'Code Review',
    teamIds: ['engineering'],
    ownerBranch: 'Software Development',
    lastReviewed: 'Nov 19, 2026',
    sensitivityLabel: 'Public',
    url: 'https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests',
    description: 'Explain what changed, request a reviewer, and check the CI results before merging a pull request.'
  },
  {
    id: 'release-checklist',
    title: 'Release Checklist and Deployment Approvals',
    system: 'GitHub Docs',
    systemColor: 'bg-slate-800',
    category: 'Releases',
    teamIds: ['engineering'],
    ownerBranch: 'Software Development',
    lastReviewed: 'Nov 20, 2026',
    sensitivityLabel: 'Public',
    url: 'https://docs.github.com/en/actions/deployment/targeting-different-environments/managing-environments-for-deployment',
    description: 'Check that the build passed, review the deployment environment and its approval rules, and confirm who is responsible for verifying the release.'
  },
  {
    id: 'spec-ba-parity',
    title: 'BA Visual & Workflow Parity Spec',
    system: 'GitHub Spec Kit',
    systemColor: 'bg-violet-700',
    category: 'Spec Kit & Skills',
    kind: 'spec-kit',
    specRole: 'Product Designer',
    teamIds: ['engineering'],
    ownerBranch: 'Software Development',
    lastReviewed: 'Dec 1, 2026',
    sensitivityLabel: 'Public',
    url: 'https://github.com/Tanmaysavaj/ops-relay/tree/development#readme',
    description: 'Preserve existing screen flows, field validation rules, and BA acceptance criteria when migrating legacy or low-code apps to cloud-native services.',
    skillPrompt: 'Follow the BA Visual & Workflow Parity Spec: before changing any migrated screen, list all existing user actions, field rules, and edge states so business analysts see zero unexpected workflow regressions.'
  },
  {
    id: 'spec-aoda-ui',
    title: 'AODA & Accessible UI Skill',
    system: 'GitHub Spec Kit',
    systemColor: 'bg-violet-700',
    category: 'Spec Kit & Skills',
    kind: 'spec-kit',
    specRole: 'Frontend Dev',
    teamIds: ['engineering'],
    ownerBranch: 'Software Development',
    lastReviewed: 'Dec 1, 2026',
    sensitivityLabel: 'Public',
    url: 'https://www.ontario.ca/page/digital-service-standard',
    description: 'Verify WCAG 2.1 AA contrast, keyboard focus order, ARIA labels, and bilingual FR/EN readiness in Copilot before opening a pull request.',
    skillPrompt: 'Apply the AODA & Accessible UI Skill: verify WCAG 2.1 AA contrast, full keyboard navigation, semantic landmarks, and clean EN/FR text wrapping across all modified components.'
  },
  {
    id: 'spec-security-rai',
    title: 'Security & Responsible AI Gate',
    system: 'GitHub Spec Kit',
    systemColor: 'bg-violet-700',
    category: 'Spec Kit & Skills',
    kind: 'spec-kit',
    specRole: 'Security / RAI',
    teamIds: ['engineering'],
    ownerBranch: 'Software Development',
    lastReviewed: 'Dec 1, 2026',
    sensitivityLabel: 'Public',
    url: 'https://docs.github.com/en/code-security',
    description: 'Check for hardcoded secrets, dependency risks, FIPPA-safe logging, and grounded source citations before approving any AI-assisted change.',
    skillPrompt: 'Run the Security & Responsible AI Gate: confirm zero secrets in code, no unverified external dependencies, FIPPA-compliant logging, and strict citation grounding with zero invented facts.'
  },
  {
    id: 'spec-purview-contract',
    title: 'Purview Data Contract & Schema Spec',
    system: 'GitHub Spec Kit',
    systemColor: 'bg-violet-700',
    category: 'Spec Kit & Skills',
    kind: 'spec-kit',
    specRole: 'Data Architect',
    teamIds: ['data'],
    ownerBranch: 'Data & Analytics',
    lastReviewed: 'Dec 1, 2026',
    sensitivityLabel: 'Public',
    url: 'https://learn.microsoft.com/en-us/purview/data-map-search',
    description: 'Confirm dataset ownership, classification sensitivity, and schema stability in Purview before building downstream analytics or Copilot prompts.',
    skillPrompt: 'Follow the Purview Data Contract Spec: verify the authoritative dataset owner, sensitivity classification, and stable column definitions before writing queries or publishing visuals.'
  },
  {
    id: 'spec-data-quality',
    title: 'Power Query Quality & Privacy Skill',
    system: 'GitHub Spec Kit',
    systemColor: 'bg-violet-700',
    category: 'Spec Kit & Skills',
    kind: 'spec-kit',
    specRole: 'QA / Data Governance',
    teamIds: ['data'],
    ownerBranch: 'Data & Analytics',
    lastReviewed: 'Dec 1, 2026',
    sensitivityLabel: 'Public',
    url: 'https://learn.microsoft.com/en-us/power-query/data-profiling-tools',
    description: 'Profile missing values, duplicate IDs, and FIPPA de-identification rules before sharing any dataset or dashboard.',
    skillPrompt: 'Apply the Power Query Quality & Privacy Skill: profile null rates, check distinct IDs against row counts for duplicates, and confirm no personal identifiers are exposed under FIPPA.'
  },
  {
    id: 'digital-service-standard',
    title: 'Ontario Digital Service Standard',
    system: 'Ontario.ca',
    systemColor: 'bg-teal-700',
    category: 'Shared Guidance',
    teamIds: null,
    ownerBranch: 'Ontario Digital Service',
    lastReviewed: 'Nov 19, 2026',
    sensitivityLabel: 'Public',
    url: 'https://www.ontario.ca/page/digital-service-standard',
    description: 'Use Ontario accessibility, privacy, and user research guidance when designing reports and digital services.'
  },
  {
    id: 'insideops',
    title: 'InsideOPS - Enterprise Intranet',
    system: 'InsideOPS',
    systemColor: 'bg-slate-700',
    category: 'Enterprise Intranet & Portal',
    teamIds: null,
    ownerBranch: 'Enterprise Services',
    lastReviewed: 'Nov 24, 2026',
    sensitivityLabel: 'Public',
    url: 'https://intra.ontario.ca/',
    description: 'The enterprise-wide intranet and central hub for OPS employees. Find announcements, ministry news, policy updates, and links to daily tools.'
  },
  {
    id: 'infogo',
    title: 'InfoGO',
    system: 'InfoGO',
    systemColor: 'bg-slate-700',
    category: 'Directory & Contacts',
    teamIds: null,
    ownerBranch: 'Enterprise Services',
    lastReviewed: 'Nov 24, 2026',
    sensitivityLabel: 'Public',
    url: 'https://infogo.gov.on.ca/',
    description: 'The official OPS employee and organizational directory. Look up staff contacts, search by ministry or division, and view organizational charts.'  
  },
  {
    id: 'win',
    title: 'WIN - Workforce Information Network',
    system: 'WIN',
    systemColor: 'bg-slate-700',
    category: 'HR & Payroll',
    teamIds: null,
    ownerBranch: 'HR Services',
    lastReviewed: 'Nov 24, 2026',
    sensitivityLabel: 'Public',
    url: 'https://hrprod.win.gov.on.ca/psp/hr92ss/',
    description: 'Access your pay stubs, leave balances, benefits, pension information, and monthly attendance confirmation. Your primary HR and payroll portal.'
  },
  {
    id: 'forte',
    title: 'FORTE - Performance & Talent',
    system: 'FORTE',
    systemColor: 'bg-slate-700',
    category: 'Performance Management',
    teamIds: null,
    ownerBranch: 'Talent Services',
    lastReviewed: 'Nov 24, 2026',
    sensitivityLabel: 'Public',
    url: 'https://tmforte.gov.on.ca/',
    description: 'Set annual performance commitments, track professional development goals, complete performance reviews, and plan your career with your manager.'
  },
  {
    id: 'ewrs',
    title: 'EWRS - Workspace Reservation System',
    system: 'EWRS',
    systemColor: 'bg-slate-700',
    category: 'Workspace Bookings',
    teamIds: null,
    ownerBranch: 'Workplace Services',
    lastReviewed: 'Nov 24, 2026',
    sensitivityLabel: 'Public',
    url: 'https://www.ewrs.gov.on.ca/home',
    description: 'Book hoteling workstations, collaboration zones, and meeting rooms across OPS government buildings for hybrid work.'
  },
  {
    id: 'onrequest',
    title: 'ON Request - IT Service Desk',
    system: 'ON Request',
    systemColor: 'bg-slate-700',
    category: 'IT & Procurement',
    teamIds: null,
    ownerBranch: 'IT Services',
    lastReviewed: 'Nov 24, 2026',
    sensitivityLabel: 'Public',
    url: 'https://intra.sd.its.gov.on.ca/ONRequest',
    description: 'Submit requests for hardware, software, laptops, computers, monitors, system access, shared drives, and specialized application permissions. Your central IT service desk portal.'
  },
  {
    id: 'learnon',
    title: 'LearnON - Learning Management System',
    system: 'LearnON',
    systemColor: 'bg-slate-700',
    category: 'Training & Development',
    teamIds: null,
    ownerBranch: 'Learning Services',
    lastReviewed: 'Nov 24, 2026',
    sensitivityLabel: 'Public',
    url: 'https://learnon.noverant.com/protected/home',
    description: 'Complete mandatory compliance training, take professional development courses, access leadership programs, and track certification requirements.'
  },
  {
    id: 'intraops-careers',
    title: 'IntraOPS Careers - Internal Jobs',
    system: 'IntraOPS',
    systemColor: 'bg-slate-700',
    category: 'Career Mobility',
    teamIds: null,
    ownerBranch: 'Talent Services',
    lastReviewed: 'Nov 24, 2026',
    sensitivityLabel: 'Public',
    url: 'https://intra.ontario.ca/',
    description: 'View internal job postings, secondment opportunities, temporary assignments, and lateral transfers within OPS before or alongside public postings.'
  }
];

export const KAIZEN_QUEUE = [
  {
    id: 'kz-1',
    title: 'Update the Node.js version in the setup guide',
    reportedBy: 'Hardik Arora',
    reportedTime: '2 hours ago',
    source: 'Local Development Setup for OPS Relay',
    status: 'Pending Review',
    severity: 'Medium',
    mudaType: 'Outdated Instructions',
    details: 'The version in the setup guide is older than the version used by the build tools.'
  },
  {
    id: 'kz-2',
    title: 'Add an example for checking duplicate records',
    reportedBy: PERSONAS.dataAnalyst.name,
    reportedTime: '1 day ago',
    source: 'Dataset Quality Checklist',
    status: 'Pending Review',
    severity: 'Medium',
    mudaType: 'Missing Guidance',
    details: 'The checklist explains empty values and errors. An example for duplicate IDs would help analysts verify new datasets.'
  }
];

export const TEAM_MEMBERS = [
  {
    id: PERSONAS.dataAnalyst.id,
    name: PERSONAS.dataAnalyst.name,
    role: PERSONAS.dataAnalyst.role,
    teamId: PERSONAS.dataAnalyst.teamId,
    status: 'active',
    onboardingComplete: false,
    joined: '2026-11-17'
  },
  {
    id: 'hardik',
    name: 'Hardik Arora',
    role: 'Software Developer',
    teamId: 'engineering',
    status: 'active',
    onboardingComplete: true,
    joined: '2026-11-02'
  },
  {
    id: 'maya',
    name: PERSONAS.maya.name,
    role: PERSONAS.maya.role,
    teamId: PERSONAS.maya.teamId,
    status: 'active',
    onboardingComplete: false,
    joined: '2026-11-30'
  }
];

// Ready-made questions and answers for each document, keyed by document id.
// The chatbot uses these for its suggested questions, and only for documents
// the signed-in user is allowed to see.
export const DOCUMENT_FAQS = {
  [ACCESSIBILITY_GUIDE.id]: ACCESSIBILITY_FAQS,
  'issues-media-clippings': [
    {
      q: 'What should I flag in the afternoon media scan?',
      a: 'In the demo workflow, flag relevant new coverage or a material change since the morning scan. Look for a ministry or program mention, a significant service issue, a stakeholder concern that needs a response, or an inaccurate claim that needs checking. Mark time-sensitive items for the Issues Management lead and record what changed, why it matters, and the source.'
    },
    {
      q: 'Which clipping tools should I use for online news, TV and radio, and social media?',
      a: 'The sample guide suggests three tool types. For online news, use the clipping service or publisher alerts. For TV or radio, use a licensed broadcast monitoring tool or a published transcript. For social media, use a monitoring dashboard or check the original public post. Confirm which tools your team has approved before using them for real work.'
    },
    {
      q: 'Where do I file and distribute media clippings?',
      a: 'In the practice workflow, save the clipping entry in the dated Media Clippings folder in the team workspace and link to the original source. Share the afternoon digest link with the Issues Management lead and the current distribution list. Route time-sensitive items to the lead as they arise.'
    }
  ],
  'issues-housebook-notes': [
    {
      q: 'How do I prepare a housebook note?',
      a: 'Confirm the issue, audience, deadline, and program-area lead. Use the template to draft the key message, verified facts, and anticipated questions. Ask the program lead to validate the facts, route the note through the review path confirmed with your Issues Management lead, and file the approved version with its date and owner.'
    },
    {
      q: 'Who is the program-area lead for my housebook note?',
      a: 'Look up the topic in your team’s current program-area contact list or use the sample role map to practise. Confirm the responsible area, named lead or acting lead, and response deadline with your Issues Management lead. If there’s no clear owner, ask the lead to assign one.'
    }
  ],
  'issues-petition-responses': [
    {
      q: 'Where can I find the petition response template?',
      a: 'Open the Petition Response Template and Guide and choose Example response template. Copy its fields into a working draft: petition reference, received date and deadline, requested action, proposed response, program lead, and review status. Use your team’s current approved template for official work.'
    },
    {
      q: 'How do I prepare a petition response?',
      a: 'Record the petition reference, requested action, and confirmed deadline. Ask the responsible program area for verified facts, draft the response using the template, and route it to the reviewers identified by your Issues Management lead. Update the record when the draft is cleared.'
    },
    {
      q: 'How do I submit an approved petition response?',
      a: 'Confirm final approval, format, deadline, and the submission channel with your Issues Management lead. In the practice workflow, record the submission time, final version, and confirmation receipt in the tracker. Use the current official submission instructions for a real response.'
    }
  ],
  'data-catalog': [
    {
      q: 'How do I find the right dataset in the data catalog?',
      a: 'Search the Microsoft Purview Data Map by name or keyword, open the asset, and check its owner and classification. Confirm it is the right source before you request access.'
    },
    {
      q: 'Who owns a dataset, and how do I request access?',
      a: "Open the dataset’s details page in Purview to see its owner or steward. Check the classification first, then contact the owner to request access."
    }
  ],
  'dataset-quality': [
    {
      q: 'What should I check before publishing a dataset?',
      a: 'Profile the data in Power Query. Check column quality for missing values and errors, and column distribution for unexpected values, before you publish.'
    },
    {
      q: 'How do I spot duplicate IDs in a dataset?',
      a: 'The checklist covers empty values and errors but does not have a duplicate-ID example yet. In Power Query, turn on column distribution for the ID column. If the distinct count is lower than the row count, there are duplicates. You can use “Flag an issue” to ask for an example to be added.'
    }
  ],
  'power-bi-report': [
    {
      q: 'How do I publish a Power BI report?',
      a: 'Connect your data in Power BI Desktop, build your visuals, then publish the report to the appropriate workspace.'
    },
    {
      q: 'Where should I publish my first draft dashboard?',
      a: 'Publish drafts to the test workspace from Power BI Desktop. Move a report to the production workspace only after it has been reviewed.'
    }
  ],
  'local-development': [
    {
      q: 'How do I run the app on my machine?',
      a: 'Install Node.js and npm, install the project dependencies, then start the Vite development server.'
    },
    {
      q: 'Which checks should I run before I push code?',
      a: 'Run the lint and build checks from the setup guide. Both should pass locally before you open a pull request.'
    }
  ],
  'pull-request': [
    {
      q: 'What should a good pull request include?',
      a: 'A clear explanation of what changed and why, and a requested reviewer. Check the CI results before you merge.'
    },
    {
      q: 'What do I check before merging a pull request?',
      a: 'Make sure CI has passed, your reviewer has approved, and the description matches the final changes.'
    }
  ],
  'release-checklist': [
    {
      q: 'What do I check before a release?',
      a: 'Confirm the build passed, review the deployment environment and its approval rules, and confirm who is responsible for verifying the release.'
    },
    {
      q: 'Who approves a deployment?',
      a: "Approval depends on the deployment environment’s rules. Check which reviewers are required for that environment before you deploy."
    }
  ],
  'spec-ba-parity': [
    {
      q: 'What spec should I use before migrating a screen or low-code app?',
      a: 'Use the BA Visual & Workflow Parity Spec in your team Spec Kit. It captures existing user actions, field validation rules, and BA acceptance criteria so cloud-native migrations do not disrupt business analysts.'
    },
    {
      q: 'What skills are in the engineering Spec Kit?',
      a: 'Your Software Development Spec Kit includes the BA Visual & Workflow Parity Spec, the AODA & Accessible UI Skill, and the Security & Responsible AI Gate. You can copy any skill straight into Copilot.'
    }
  ],
  'spec-aoda-ui': [
    {
      q: 'How do I check AODA accessibility in my UI changes?',
      a: 'Apply the AODA & Accessible UI Skill from your Spec Kit to verify WCAG 2.1 AA contrast, keyboard navigation, ARIA labels, and bilingual EN/FR readiness before opening a pull request.'
    }
  ],
  'spec-security-rai': [
    {
      q: 'What security and Responsible AI checks should I run before release?',
      a: 'Run the Security & Responsible AI Gate from your Spec Kit: verify zero hardcoded secrets, clean dependencies, FIPPA-safe logging, and grounded source citations.'
    }
  ],
  'spec-purview-contract': [
    {
      q: 'What spec should I use before building a dataset or report?',
      a: 'Use the Purview Data Contract & Schema Spec in your Data & Analytics Spec Kit to confirm dataset ownership, sensitivity classification, and stable column definitions.'
    },
    {
      q: 'What skills are in the data Spec Kit?',
      a: 'Your Data & Analytics Spec Kit includes the Purview Data Contract & Schema Spec and the Power Query Quality & Privacy Skill. You can copy either instruction straight into Copilot.'
    }
  ],
  'spec-data-quality': [
    {
      q: 'How do I check data quality and FIPPA privacy before publishing?',
      a: 'Apply the Power Query Quality & Privacy Skill from your Spec Kit to profile missing values, check for duplicate IDs, and confirm no personal identifiers are exposed.'
    }
  ],
  'spec-issues-housebook': [
    {
      q: 'What skills are in the issues management Spec Kit?',
      a: 'Your Issues Management Spec Kit includes the Housebook Note Structure & Tone Spec and the Media Scan & Verification Skill. You can copy either instruction straight into Copilot.'
    },
    {
      q: 'What spec should I use when drafting a housebook note?',
      a: 'Use the Housebook Note Structure & Tone Spec in your Spec Kit to structure neutral key messages, verified facts, and anticipated questions before routing to the program-area lead.'
    }
  ],
  'spec-issues-fippa': [
    {
      q: 'How do I verify a media scan summary before distributing it?',
      a: 'Apply the Media Scan & Verification Skill from your Spec Kit to confirm what changed, link to the original source, and ensure FIPPA-safe handling.'
    }
  ],
  'digital-service-standard': [
    {
      q: 'What does the Digital Service Standard say about accessibility and privacy?',
      a: 'It asks teams to design for accessibility, protect privacy, and use user research when building reports and digital services. It applies to every team.'
    }
  ],
  'win': [
    {
      q: 'Where can I see my paystubs and tax documents?',
      a: 'Log in to WIN (Workforce Information Network) at https://hrprod.win.gov.on.ca/psp/hr92ss/. Select Payroll, then Paycheques to access all your paystubs and tax slips.'
    },
    {
      q: 'How do I check my vacation and sick leave balance?',
      a: 'Open WIN and select Leave to see your current vacation and sick leave credits. This updates based on your pay cycle.'
    },
    {
      q: 'How do I confirm my benefits enrollment?',
      a: 'Go to WIN, select Benefits, and review your current enrollment. Contact HR if you need to make changes.'
    }
  ],
  'infogo': [
    {
      q: "How do I find a colleague's contact information?",
      a: "Search InfoGO (https://infogo.gov.on.ca/) by name, email, or ministry. You will find their office location, phone, and reporting structure."
    },
    {
      q: "How do I find my team's organizational chart?",
      a: 'Open InfoGO, search your branch or team name, and select the organizational view to see the reporting structure.'
    },
    {
      q: 'How do I find my team org chart?',
      a: 'Open InfoGO, search your branch or team name, and select the organizational view to see the reporting structure.'
    },
    {
      q: 'How do I find HR contacts?',
      a: 'Search InfoGO (https://infogo.gov.on.ca/) for HR or Human Resources. You can filter by ministry to find your branch HR team.'
    },
    {
      q: 'Who is HR?',
      a: 'Search InfoGO (https://infogo.gov.on.ca/) for HR or Human Resources. You can filter by ministry to find your branch HR team.'
    },
    {
      q: 'Who do I contact about hiring?',
      a: 'Find your branch HR contacts in InfoGO (https://infogo.gov.on.ca/). They handle all hiring and recruitment questions.'
    }
  ],
  'forte': [
    {
      q: 'How do I set my annual performance goals?',
      a: 'Log in to FORTE (https://tmforte.gov.on.ca/) and create your performance commitments at the start of the fiscal year. Discuss with your manager to align on expectations.'
    },
    {
      q: 'How do I track my professional development?',
      a: 'In FORTE, add learning and development goals, track training completion, and discuss career growth plans with your manager during performance conversations.'
    }
  ],
  'ewrs': [
    {
      q: 'How do I book a desk for hybrid work?',
      a: 'Visit the EWRS portal (https://www.ewrs.gov.on.ca/home) and search for available hoteling workstations by building and date. Book the desk and confirm your reservation.'
    },
    {
      q: 'How do I book a meeting room?',
      a: 'Open EWRS, select the building and date you need, then browse available collaboration zones and meeting rooms. Reserve your space and you will get a confirmation.'
    }
  ],
  'onrequest': [
    {
      q: 'How do I request access to a system or shared drive?',
      a: 'Submit a request in ON Request (https://intra.sd.its.gov.on.ca/ONRequest) with the system name and access level you need. Your manager must approve before IT processes it.'
    },
    {
      q: 'How do I order new hardware or software?',
      a: 'Open ON Request and select Hardware or Software. Fill in your requirements, attach any quotes if needed, and submit for approval.'
    },
    {
      q: 'How do I order a laptop or hardware?',
      a: 'Open ON Request and select Hardware or Software. Fill in your requirements, attach any quotes if needed, and submit for approval.'
    },
    {
      q: 'I need a laptop or computer',
      a: 'Open ON Request and select Hardware or Software. Fill in your requirements, attach any quotes if needed, and submit for approval.'
    }
  ],
  'learnon': [
    {
      q: 'Where do I find my mandatory training?',
      a: 'Log in to LearnON (https://learnon.noverant.com/protected/home) and check your Learning Plan. All mandatory courses like accessibility and cybersecurity training are listed with due dates.'
    },
    {
      q: 'How do I track my training completion?',
      a: 'Open LearnON and view your transcript to see completed courses, certificates earned, and any outstanding training requirements.'
    }
  ],
  'intraops-careers': [
    {
      q: 'How do I find internal job opportunities?',
      a: 'Visit IntraOPS Careers (https://intra.ontario.ca/) to browse internal postings, secondments, and temporary assignments within OPS before they go public.'
    },
    {
      q: 'How do I apply for an internal job posting?',
      a: 'Find the posting on IntraOPS, click Apply, and submit your application. Notify your manager, as internal moves often require their sign-off.'
    }
  ],
  'insideops': [
    {
      q: 'Where is the intranet?',
      a: 'InsideOPS (https://intra.ontario.ca/) is the central intranet for employee news, policy updates, and executive messages.'
    },
    {
      q: 'Where do I find OPS announcements and news?',
      a: 'Visit InsideOPS (https://intra.ontario.ca/) for the latest enterprise announcements, ministry news, policy updates, and leadership communications.'
    },
    {
      q: 'How do I find links to all my daily work tools?',
      a: 'InsideOPS has a central launchpad with quick links to WIN, InfoGO, LearnON, ON Request, and other daily tools all in one place.'
    }
  ]
};

/* ---------- General OPS questions (available to every user) ---------- */

// Question wording lives here so the suggestion chips and the answer logic always agree.
export const GENERAL_QUESTIONS = {
  paystub: 'How can I see my paystub?',
  payCalendar: 'When is the next payday or holiday?',
  events: 'What OPS events are coming up?'
};

export const HR_PORTAL = {
  id: 'win',
  title: 'WIN - Workforce Information Network',
  system: 'WIN',
  url: 'https://hrprod.win.gov.on.ca/psp/hr92ss/'
};

// From the OPS pay and holidays calendar. P = payday, H = holiday. Dates are YYYY-MM-DD.
export const PAY_CALENDAR = {
  paydays: ['2026-11-05', '2026-11-19', '2026-12-03', '2026-12-17', '2026-12-31'],
  holidays: [
    { date: '2026-11-11', name: 'Remembrance Day' },
    { date: '2026-12-25', name: 'Christmas Day' },
    { date: '2026-12-28', name: 'Boxing Day (observed)' }
  ]
};

// From the InsideOPS Events Calendar (last updated Nov 20, 2026).
// `until` is the last day of the event (YYYY-MM-DD), or null for a recurring event.
export const OPS_EVENTS_CALENDAR = {
  lastUpdated: 'Nov 20, 2026',
  url: 'https://intra.ontario.ca/ops-events-calendar',
  events: [
    { category: 'Learning and Development', when: 'Nov 24 to 26', until: '2026-11-26', title: '2026 Ontario Geological Survey Virtual Showcase' },
    { category: 'Learning and Development', when: 'Nov 25, 12:45 p.m.', until: '2026-11-25', title: 'Presentation on First Nations information governance' },
    { category: 'Learning and Development', when: 'Nov 25, 2 p.m.', until: '2026-11-25', title: 'The ultimate guide to Microsoft Planner' },
    { category: 'Learning and Development', when: 'Nov 26, 10 a.m.', until: '2026-11-26', title: 'Customize your Copilot Chat experience' },
    { category: 'Learning and Development', when: 'Nov 26, 1 p.m.', until: '2026-11-26', title: '“IAmA Digital ...” OPSer working with AI' },
    { category: 'Learning and Development', when: 'Dec 3, 11:30 a.m.', until: '2026-12-03', title: 'International Day of Persons with Disabilities: An OPS celebration' },
    { category: 'Learning and Development', when: 'Dec 3, 1 p.m.', until: '2026-12-03', title: 'Grief in unexpected places: Cancer, mental health and the holidays' },
    { category: 'Learning and Development', when: 'Dec 10, 10 a.m.', until: '2026-12-10', title: 'Designing digital: Modernizing early years and child care services' },
    { category: 'OPS charities', when: 'Thursdays, 1 to 1:30 p.m.', until: null, title: 'United Way Impact Thursdays virtual learning sessions' },
    { category: 'OPS charities', when: 'Dec 1, 1 p.m.', until: '2026-12-01', title: 'BOPSers and United Way present: “From Awareness to Action - Supporting Ontarios Missing Black Boys”' }
  ]
};
