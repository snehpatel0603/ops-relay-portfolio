import { useEffect, useState } from 'react';
import { ACCESSIBILITY_GUIDE } from './accessibilityGuide';
import { FEDERATED_SOURCES, KAIZEN_QUEUE, PERSONAS, TEAMS, TEAM_MEMBERS } from './mockData';

const STORAGE_KEY = 'ops-relay.team-workspace.v6';
const ROLE_SWAP_KEY = 'ops-relay.team-workspace.v5';
const ISSUES_MANAGEMENT_KEY = 'ops-relay.team-workspace.v4';
const LEGACY_STORAGE_KEYS = [
  ROLE_SWAP_KEY,
  ISSUES_MANAGEMENT_KEY,
  'ops-relay.team-workspace.v3',
  'ops-relay.team-workspace.v2',
  'ops-relay.team-workspace.v1',
];

const employeeTemplates = {
  [PERSONAS.dataAnalyst.teamId]: PERSONAS.dataAnalyst,
  [PERSONAS.hardik.teamId]: PERSONAS.hardik,
  [PERSONAS.maya.teamId]: PERSONAS.maya,
};

const systemColors = {
  SharePoint: 'bg-teal-600',
  Confluence: 'bg-blue-600',
  'Azure DevOps': 'bg-sky-600',
  'Corporate Intranet': 'bg-indigo-600',
  'GitHub Spec Kit': 'bg-violet-700',
};

function createId() {
  return crypto.randomUUID?.() ?? crypto.getRandomValues(new Uint32Array(4)).join('-');
}

function addIssuesManagementSamples(saved) {
  // Older workspaces that already contain Maya have already received the new sample data.
  if (saved.members.some(member => member.id === PERSONAS.maya.id)) return saved;

  const savedDocumentIds = new Set(saved.documents.map(document => document.id));
  const newDocuments = FEDERATED_SOURCES.filter(source =>
    source.teamIds?.includes(PERSONAS.maya.teamId) && !savedDocumentIds.has(source.id)
  );
  const maya = TEAM_MEMBERS.find(member => member.id === PERSONAS.maya.id);

  return {
    ...saved,
    members: [...saved.members, maya],
    documents: [...saved.documents, ...newDocuments],
  };
}

function migrateRoleSwap(saved, key) {
  const workspace = key === ISSUES_MANAGEMENT_KEY ? saved : addIssuesManagementSamples(saved);
  const { id, name, role } = PERSONAS.dataAnalyst;
  const members = workspace.members.map(member => (
    member.id === 'sneh' ? { ...member, id, name, role } : member
  ));

  // Append only the newly introduced guide. Existing entries and removals are saved as-is.
  const documents = !workspace.documents.some(document => document.id === ACCESSIBILITY_GUIDE.id)
    ? [...workspace.documents, ACCESSIBILITY_GUIDE]
    : workspace.documents;

  return { ...workspace, members, documents };
}

function migrateWorkspace(saved, key) {
  const workspace = key === ROLE_SWAP_KEY ? saved : migrateRoleSwap(saved, key);
  const members = workspace.members.map(member => {
    // Seeded users could previously move teams without losing their original title.
    const seed = TEAM_MEMBERS.find(entry => entry.id === member.id);
    const team = TEAMS.find(entry => entry.id === member.teamId);
    if (member.status === 'active' && seed && team && member.role === seed.role && team.id !== seed.teamId) {
      return { ...member, role: team.defaultRole };
    }
    return member;
  });

  return { ...workspace, members };
}

function readWorkspace() {
  for (const key of [STORAGE_KEY, ...LEGACY_STORAGE_KEYS]) {
    try {
      const saved = JSON.parse(window.localStorage.getItem(key));
      if (Array.isArray(saved?.members) && Array.isArray(saved?.documents)) {
        const workspace = key === STORAGE_KEY ? saved : migrateWorkspace(saved, key);
        return {
          ...workspace,
          kaizenIssues: Array.isArray(workspace.kaizenIssues) ? workspace.kaizenIssues : KAIZEN_QUEUE,
        };
      }
    } catch {
      // Try an older saved workspace if storage is unavailable or the data is malformed.
    }
  }

  return { members: TEAM_MEMBERS, documents: FEDERATED_SOURCES, kaizenIssues: KAIZEN_QUEUE };
}

function employeeTemplate(teamId) {
  return employeeTemplates[teamId] ?? PERSONAS.hardik;
}

function onboardingTasksFor(member) {
  if (member.onboardingTasks) return member.onboardingTasks;
  const seedTasks = Object.values(employeeTemplates).find(template => template.id === member.id)?.onboardingTasks;
  if (seedTasks) return seedTasks;
  return employeeTemplate(member.teamId).onboardingTasks.map(task => ({ ...task, done: false }));
}

function updateActiveMember(state, id, update) {
  return {
    ...state,
    members: state.members.map(member => (
      member.id === id && member.status === 'active' ? update(member) : member
    )),
  };
}

function validAudience(teamIds) {
  return teamIds === null || (
    Array.isArray(teamIds) && teamIds.length > 0 &&
    teamIds.every(id => TEAMS.some(team => team.id === id))
  );
}

export default function useTeamWorkspace() {
  const [workspace, setWorkspace] = useState(readWorkspace);
  const { members, documents, kaizenIssues = KAIZEN_QUEUE } = workspace;

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
    } catch {
      // Keep the workspace available in memory when storage is unavailable.
    }
  }, [workspace]);

  const employeePersonas = members.filter(member => member.status === 'active').map(member => {
    const template = employeeTemplate(member.teamId);
    const avatar = member.name.split(/\s+/).slice(0, 2).map(part => part[0].toUpperCase()).join('');
    return { ...template, ...member, avatar, onboardingTasks: onboardingTasksFor(member) };
  });
  const personas = [...employeePersonas, PERSONAS.manager];

  function addMember({ name, role, teamId, email = '' }) {
    if (!name.trim() || !role.trim() || !TEAMS.some(team => team.id === teamId)) {
      return 'Enter a name and role and choose a team.';
    }
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail) return 'Enter a work email.';

    const normalizedName = name.trim();
    const alreadyActive = members.some(member => {
      if (member.status !== 'active') return false;
      if (member.email) return member.email.toLowerCase() === normalizedEmail;
      return member.teamId === teamId && member.name.toLowerCase() === normalizedName.toLowerCase();
    });
    if (alreadyActive) return 'This person is already on an active team.';

    const member = {
      id: createId(), name: normalizedName, role: role.trim(), teamId, email: normalizedEmail,
      onboardingComplete: false, status: 'active', reminderCount: 0, lastRemindedAt: null,
    };
    setWorkspace(state => ({ ...state, members: [...state.members, member] }));
  }

  function offboardMember(id) {
    setWorkspace(state => updateActiveMember(state, id, member => ({ ...member, status: 'offboarded' })));
  }

  function changeMemberTeam(id, teamId) {
    const team = TEAMS.find(entry => entry.id === teamId);
    if (!team) return 'Choose a valid team.';
    const member = members.find(entry => entry.id === id && entry.status === 'active');
    if (!member) return 'This user is no longer active.';
    if (member.teamId === team.id) return;

    setWorkspace(state => updateActiveMember(state, id, current => ({
      ...current,
      teamId: team.id,
      role: team.defaultRole,
      // Preserve the original checklist before switching the team used for defaults.
      onboardingTasks: onboardingTasksFor(current),
    })));
  }

  function remindMember(id) {
    const lastRemindedAt = new Date().toISOString();
    setWorkspace(state => updateActiveMember(state, id, member => member.onboardingComplete ? member : {
      ...member, lastRemindedAt, reminderCount: (member.reminderCount ?? 0) + 1,
    }));
  }

  function completeOnboarding(id) {
    setWorkspace(state => updateActiveMember(state, id, member => ({
      ...member, onboardingComplete: true,
      onboardingTasks: onboardingTasksFor(member).map(task => ({ ...task, done: true })),
    })));
  }

  function toggleTask(id, taskId) {
    setWorkspace(state => updateActiveMember(state, id, member => {
      const onboardingTasks = onboardingTasksFor(member).map(task => (
        task.id === taskId ? { ...task, done: !task.done } : task
      ));
      return { ...member, onboardingTasks, onboardingComplete: onboardingTasks.every(task => task.done) };
    }));
  }

  function addDocument({ title, description, system, category, url, teamIds, kind, specRole, skillPrompt }) {
    if (!validAudience(teamIds)) return 'Choose all teams or select at least one team.';

    let address;
    try {
      address = new URL(url);
    } catch {
      return 'Enter a valid document link.';
    }
    if (!['https:', 'http:'].includes(address.protocol)) return 'Use an HTTP or HTTPS document link.';

    const document = {
      id: createId(), title, description, system, category, url: address.href, teamIds,
      systemColor: systemColors[system] ?? 'bg-slate-600',
      ownerBranch: PERSONAS.manager.branch,
      lastReviewed: 'Dec 1, 2026',
      ...(kind ? { kind } : {}),
      ...(specRole ? { specRole } : {}),
      ...(skillPrompt ? { skillPrompt } : {}),
    };
    setWorkspace(state => ({ ...state, documents: [...state.documents, document] }));
  }

  function updateDocument(id, { title, description, system, category, url, teamIds, kind, specRole, skillPrompt }) {
    if (!validAudience(teamIds)) return 'Choose all teams or select at least one team.';

    let href;
    if (url !== undefined) {
      try {
        const address = new URL(url);
        if (!['https:', 'http:'].includes(address.protocol)) return 'Use an HTTP or HTTPS document link.';
        href = address.href;
      } catch {
        return 'Enter a valid document link.';
      }
    }

    setWorkspace(state => ({
      ...state,
      documents: state.documents.map(document => {
        if (document.id !== id) return document;
        return {
          ...document,
          ...(title !== undefined ? { title } : {}),
          ...(description !== undefined ? { description } : {}),
          ...(system !== undefined ? { system, systemColor: systemColors[system] ?? document.systemColor ?? 'bg-slate-600' } : {}),
          ...(category !== undefined ? { category } : {}),
          ...(href !== undefined ? { url: href } : {}),
          ...(kind !== undefined ? { kind } : {}),
          ...(specRole !== undefined ? { specRole } : {}),
          ...(skillPrompt !== undefined ? { skillPrompt } : {}),
          teamIds,
        };
      }),
    }));
  }

  function updateDocumentTeams(id, teamIds) {
    if (!validAudience(teamIds)) return 'Choose all teams or select at least one team.';
    setWorkspace(state => ({
      ...state,
      documents: state.documents.map(document => document.id === id ? { ...document, teamIds } : document),
    }));
  }

  function removeDocument(id) {
    setWorkspace(state => ({ ...state, documents: state.documents.filter(document => document.id !== id) }));
  }

  function addKaizenIssue({ title, source, details, reportedBy, mudaType = 'Outdated Content', severity = 'Medium' }) {
    const issue = {
      id: `kz-${createId()}`,
      title: title.trim() || `${mudaType}: ${source}`,
      reportedBy: reportedBy || 'Team Member',
      reportedTime: 'Just now',
      source: source || 'Team document',
      status: 'Pending Review',
      severity,
      mudaType,
      details: details.trim(),
    };
    setWorkspace(state => ({ ...state, kaizenIssues: [issue, ...(state.kaizenIssues ?? KAIZEN_QUEUE)] }));
  }

  function resolveKaizenIssue(id) {
    setWorkspace(state => ({
      ...state,
      kaizenIssues: (state.kaizenIssues ?? KAIZEN_QUEUE).map(issue => (
        issue.id === id ? { ...issue, status: 'Resolved' } : issue
      )),
    }));
  }

  return {
    members, documents, kaizenIssues, personas, addMember, offboardMember, changeMemberTeam, remindMember, completeOnboarding, toggleTask,
    addDocument, updateDocument, updateDocumentTeams, removeDocument, addKaizenIssue, resolveKaizenIssue,
  };
}
