const ministry = 'Ministry of Public and Business Service Delivery and Procurement (MPBSDP)';
const branch = 'Enterprise Digital Platforms Branch';

export const TEAMS = [
  { id: 'data', name: 'Data & Analytics' },
  { id: 'engineering', name: 'Software Development' }
];

export const PERSONAS = {
  tanmay: {
    id: 'tanmay',
    name: 'Tanmay Savaj',
    role: 'Technical Manager',
    avatar: 'TS',
    ministry,
    branch,
    personaType: 'management'
  },
  sneh: {
    id: 'sneh',
    name: 'Sneh Patel',
    role: 'Data Analyst',
    avatar: 'SP',
    ministry,
    branch,
    personaType: 'employee',
    teamId: 'data',
    onboardingTasks: [
      { id: 1, text: 'Confirm access to the analytics workspace', done: true, source: 'Power BI' },
      { id: 2, text: 'Review the data catalog and find your team datasets', done: true, source: 'Microsoft Purview' },
      { id: 3, text: 'Validate a sample dataset with the team’s quality checklist', done: false, source: 'Team documents' },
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
  }
};

export const FEDERATED_SOURCES = [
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
    description: 'Use Ontario’s accessibility, privacy, and user research guidance when designing reports and digital services.'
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
    reportedBy: 'Sneh Patel',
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
    id: 'sneh',
    name: 'Sneh Patel',
    role: 'Data Analyst',
    teamId: 'data',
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
  }
];

// Ready-made questions and answers for each document, keyed by document id.
// The chatbot uses these for its suggested questions, and only for documents
// the signed-in user is allowed to see.
export const DOCUMENT_FAQS = {
  'data-catalog': [
    {
      q: 'How do I find the right dataset in the data catalog?',
      a: 'Search the Microsoft Purview Data Map by name or keyword, open the asset, and check its owner and classification. Confirm it is the right source before you request access.'
    },
    {
      q: 'Who owns a dataset, and how do I request access?',
      a: 'Open the dataset’s details page in Purview to see its owner or steward. Check the classification first, then contact the owner to request access.'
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
      a: 'Approval depends on the deployment environment’s rules. Check which reviewers are required for that environment before you deploy.'
    }
  ],
  'digital-service-standard': [
    {
      q: 'What does the Digital Service Standard say about accessibility and privacy?',
      a: 'It asks teams to design for accessibility, protect privacy, and use user research when building reports and digital services. It applies to every team.'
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
  id: 'hr-portal',
  title: 'OPS HR portal: Payroll › Paycheques',
  system: 'hrprod.win.gov.on.ca',
  url: 'https://hrprod.win.gov.on.ca/'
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
    { category: 'OPS charities', when: 'Thursdays, 1 to 1:30 p.m.', until: null, title: 'United Way’s Impact Thursdays virtual learning sessions' },
    { category: 'OPS charities', when: 'Dec 1, 1 p.m.', until: '2026-12-01', title: 'BOPSers and United Way present: “From Awareness to Action - Supporting Ontario’s Missing Black Boys”' }
  ]
};
