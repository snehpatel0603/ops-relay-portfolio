import React from 'react';
import { AlertTriangle, Check } from 'lucide-react';
import ManagerDocuments from './ManagerDocuments';
import ManagerPeople from './ManagerPeople';

function FlaggedDocuments({ issues, onResolveIssue, onNotifyOwner, language }) {
  const openCount = issues.filter(issue => issue.status !== 'Resolved').length;
  const isFr = language === 'FR';
  const cardClass = 'border-slate-200 bg-white text-slate-900';
  const itemClass = 'border-slate-200 bg-slate-50';
  const mutedClass = 'text-slate-600';

  return (
    <section aria-labelledby="flagged-documents-heading" className={`rounded-2xl border p-5 shadow-sm ${cardClass}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 id="flagged-documents-heading" className="flex items-center gap-2 text-base font-bold">
          <AlertTriangle aria-hidden="true" className="h-4 w-4 text-amber-700" />
          {isFr ? 'Documents signalés' : 'Flagged documents'}
        </h3>
        <span className="rounded px-2 py-0.5 text-xs font-semibold bg-amber-100 text-amber-900">
          {openCount} {isFr ? 'ouverts' : 'open'}
        </span>
      </div>

      <ul className="space-y-3">
        {issues.map(issue => (
          <li key={issue.id} className={`rounded-xl border p-3 ${itemClass}`}>
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-semibold">{issue.title}</p>
              {issue.reportedTime === 'Just now' && (
                <span className="shrink-0 rounded bg-sky-700 px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">New</span>
              )}
            </div>
            <p className={`mt-1 text-xs leading-relaxed ${mutedClass}`}>{issue.details}</p>
            <p className={`mt-2 text-xs ${mutedClass}`}>{issue.source} · {isFr ? 'Signalé par' : 'Reported by'} {issue.reportedBy}</p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-2 border-slate-200">
              {issue.status === 'Resolved' ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  <Check aria-hidden="true" className="h-3.5 w-3.5" />
                  {isFr ? 'Résolu' : 'Resolved'}
                </span>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => onNotifyOwner(issue)}
                    className="text-xs font-semibold hover:underline text-sky-800"
                  >
                    {isFr ? 'Aviser le responsable' : 'Notify owner'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onResolveIssue(issue.id)}
                    className="rounded-md bg-emerald-700 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    {isFr ? 'Marquer résolu' : 'Mark resolved'}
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
  kaizenIssues = [],
  onResolveKaizenIssue,
  onNotifyOwner,
  onAddMember,
  onChangeMemberTeam,
  onOffboardMember,
  onRemindMember,
  onCompleteOnboarding,
  onAddDocument,
  onUpdateDocument,
  onUpdateDocumentTeams,
  onRemoveDocument,
  language = 'EN',
}) {
  const isFr = language === 'FR';
  const activeMembers = members.filter(member => member.status === 'active');
  const metrics = [
    { label: isFr ? 'Utilisateurs actifs' : 'Active users', count: activeMembers.length },
    { label: isFr ? 'Intégration en cours' : 'Onboarding incomplete', count: activeMembers.filter(member => !member.onboardingComplete).length },
    { label: isFr ? 'Ressources & specs' : 'Shared resources', count: documents.length },
  ];
  const cardClass = 'border-slate-200 bg-white text-slate-900';
  const metricClass = 'border-slate-200 bg-slate-50 text-slate-900';
  const mutedClass = 'text-slate-600';

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
      <section aria-labelledby="team-management-heading" className={`rounded-2xl border p-5 shadow-sm ${cardClass}`}>
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 id="team-management-heading" className="text-xl font-bold tracking-tight">
              {isFr ? 'Gestion d’équipe' : 'Team management'}
            </h2>
            <p className={`mt-1 text-sm ${mutedClass}`}>{persona.name} · {persona.role}</p>
          </div>
          <dl className="grid gap-2 min-[400px]:grid-cols-3">
            {metrics.map(metric => (
              <div key={metric.label} className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 min-[400px]:block ${metricClass}`}>
                <dt className={`text-xs font-medium ${mutedClass}`}>{metric.label}</dt>
                <dd className="text-lg font-bold">{metric.count}</dd>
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
            onUpdateDocument={onUpdateDocument}
            onUpdateDocumentTeams={onUpdateDocumentTeams}
            onRemoveDocument={onRemoveDocument}
          />
        </div>
        <FlaggedDocuments
          issues={kaizenIssues}
          onResolveIssue={onResolveKaizenIssue}
          onNotifyOwner={onNotifyOwner}
          language={language}
        />
      </div>
    </div>
  );
}
