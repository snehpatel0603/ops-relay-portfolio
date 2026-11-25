import { useEffect, useState } from 'react';
import { FEDERATED_SOURCES, PERSONAS, TEAMS, TEAM_MEMBERS } from './mockData';

const STORAGE_KEY = 'ops-relay.team-workspace.v2';

const systemColors = {
  SharePoint: 'bg-teal-600',
  Confluence: 'bg-blue-600',
  'Azure DevOps': 'bg-sky-600',
  'Corporate Intranet': 'bg-indigo-600',
};

function createId() {
  return crypto.randomUUID?.() ?? crypto.getRandomValues(new Uint32Array(4)).join('-');
}

function readWorkspace() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) || window.localStorage.getItem('ops-relay.team-workspace.v1');
    const saved = raw ? JSON.parse(raw) : null;
    if (Array.isArray(saved?.members) && Array.isArray(saved?.documents)) {
      const savedDocMap = new Map(saved.documents.map(doc => [doc.id, doc]));
      const mergedDocs = FEDERATED_SOURCES.map(source => {
        const existing = savedDocMap.get(source.id);
        return existing ? { ...source, teamIds: existing.teamIds ?? source.teamIds } : source;
      });
      for (const doc of saved.documents) {
        if (!FEDERATED_SOURCES.some(s => s.id === doc.id)) {
          mergedDocs.push(doc);
        }
      }
      return { ...saved, documents: mergedDocs };
    }
  } catch {
    // The demo also works in browsers that restrict storage.
  }

  return { members: TEAM_MEMBERS, documents: FEDERATED_SOURCES };
}

function onboardingTasksFor(member) {
  if (member.onboardingTasks) return member.onboardingTasks;
  const template = member.teamId === 'data' ? PERSONAS.sneh : PERSONAS.hardik;
  if (member.id === template.id) return template.onboardingTasks;
  return template.onboardingTasks.map(task => ({ ...task, done: false }));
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
  const { members, documents } = workspace;

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
    } catch {
      // Keep the workspace available in memory when storage is unavailable.
    }
  }, [workspace]);

  const employeePersonas = members.filter(member => member.status === 'active').map(member => {
    const template = member.teamId === 'data' ? PERSONAS.sneh : PERSONAS.hardik;
    const avatar = member.name.split(/\s+/).slice(0, 2).map(part => part[0].toUpperCase()).join('');
    return { ...template, ...member, avatar, onboardingTasks: onboardingTasksFor(member) };
  });
  const personas = [...employeePersonas, PERSONAS.tanmay];

  function addMember({ name, role, teamId, email = '' }) {
    if (!name.trim() || !role.trim() || !TEAMS.some(team => team.id === teamId)) {
      return 'Enter a name and role and choose a team.';
    }
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedName = name.trim();
    const alreadyActive = members.some(member => {
      if (member.status !== 'active') return false;
      if (normalizedEmail && member.email) return member.email.toLowerCase() === normalizedEmail;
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
    if (!TEAMS.some(team => team.id === teamId)) return 'Choose a valid team.';
    if (!members.some(member => member.id === id && member.status === 'active')) {
      return 'This user is no longer active.';
    }

    setWorkspace(state => updateActiveMember(state, id, member => ({
      ...member,
      teamId,
      // Preserve the original checklist before switching the team used for defaults.
      onboardingTasks: onboardingTasksFor(member),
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

  function addDocument({ title, description, system, category, url, teamIds }) {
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
      ownerBranch: PERSONAS.tanmay.branch,
    };
    setWorkspace(state => ({ ...state, documents: [...state.documents, document] }));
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

  return {
    members, documents, personas, addMember, offboardMember, changeMemberTeam, remindMember, completeOnboarding, toggleTask,
    addDocument, updateDocumentTeams, removeDocument,
  };
}
