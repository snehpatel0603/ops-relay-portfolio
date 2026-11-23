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
