import React, { useState } from 'react';
import { AlertTriangle, Check } from 'lucide-react';
import { KAIZEN_QUEUE } from '../data/mockData';
import ManagerDocuments from './ManagerDocuments';
import ManagerPeople from './ManagerPeople';

function FlaggedDocuments() {
  const [issues, setIssues] = useState(KAIZEN_QUEUE);
  const openCount = issues.filter(issue => issue.status !== 'Resolved').length;

  function resolveIssue(id) {
    setIssues(current => current.map(issue => issue.id === id ? { ...issue, status: 'Resolved' } : issue));
  }

  return (
    <section aria-labelledby="flagged-documents-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 id="flagged-documents-heading" className="flex items-center gap-2 text-base font-bold text-slate-900">
          <AlertTriangle aria-hidden="true" className="h-4 w-4 text-amber-700" />
          Flagged documents
        </h3>
        <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">{openCount} open</span>
      </div>

      <ul className="space-y-3">
        {issues.map(issue => (
          <li key={issue.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <p className="text-sm font-semibold text-slate-900">{issue.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">{issue.details}</p>
            <p className="mt-2 text-xs text-slate-600">{issue.source} · Reported by {issue.reportedBy}</p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2">
              {issue.status === 'Resolved' ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  <Check aria-hidden="true" className="h-3.5 w-3.5" />
                  Resolved
                </span>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => window.alert(`Notifying the document owner about ${issue.title}.`)}
                    className="text-xs font-semibold text-sky-800 hover:underline"
                  >
                    Notify owner
                  </button>
                  <button
                    type="button"
                    onClick={() => resolveIssue(issue.id)}
                    className="rounded-md bg-emerald-700 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    Mark resolved
                  </button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function ManagerDashboard({
  persona,
  members,
  teams,
  documents,
  onAddMember,
  onChangeMemberTeam,
  onOffboardMember,
  onRemindMember,
  onCompleteOnboarding,
  onAddDocument,
  onUpdateDocumentTeams,
  onRemoveDocument,
}) {
  const activeMembers = members.filter(member => member.status === 'active');
  const metrics = [
    { label: 'Active users', count: activeMembers.length },
    { label: 'Onboarding incomplete', count: activeMembers.filter(member => !member.onboardingComplete).length },
    { label: 'Shared documents', count: documents.length },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
      <section aria-labelledby="team-management-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 id="team-management-heading" className="text-xl font-bold tracking-tight text-slate-900">
              Team management
            </h2>
            <p className="mt-1 text-sm text-slate-600">{persona.name} · {persona.role}</p>
          </div>
          <dl className="grid gap-2 min-[400px]:grid-cols-3">
            {metrics.map(metric => (
              <div key={metric.label} className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 min-[400px]:block">
                <dt className="text-xs font-medium text-slate-600">{metric.label}</dt>
                <dd className="text-lg font-bold text-slate-900">{metric.count}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <ManagerPeople
            members={members}
            teams={teams}
            onAddMember={onAddMember}
            onChangeMemberTeam={onChangeMemberTeam}
            onOffboardMember={onOffboardMember}
            onRemindMember={onRemindMember}
            onCompleteOnboarding={onCompleteOnboarding}
          />
          <ManagerDocuments
            documents={documents}
            teams={teams}
            onAddDocument={onAddDocument}
            onUpdateDocumentTeams={onUpdateDocumentTeams}
            onRemoveDocument={onRemoveDocument}
          />
        </div>
        <FlaggedDocuments />
      </div>
    </div>
  );
}
