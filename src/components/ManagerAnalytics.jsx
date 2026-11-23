import React, { useState } from 'react';
import { Bell, BookOpen, ClipboardCheck, Users } from 'lucide-react';

function Metric({ label, value, detail, icon: Icon }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <dt className="flex items-center justify-between gap-2 text-sm font-medium text-slate-700">
        {label}
        <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-sky-700" />
      </dt>
      <dd className="mt-2 text-3xl font-bold tabular-nums text-slate-900">{value}</dd>
      <dd className="mt-1 text-sm text-slate-600">{detail}</dd>
    </div>
  );
}

const memberCount = (count) => `${count} ${count === 1 ? 'member' : 'members'}`;

const reminderDate = new Intl.DateTimeFormat('en-CA', {
  dateStyle: 'medium',
  timeStyle: 'short',
});

export default function ManagerAnalytics({ members, teams, documents }) {
  const [selectedTeamId, setSelectedTeamId] = useState('');
  const visibleTeams = selectedTeamId ? teams.filter(team => team.id === selectedTeamId) : teams;
  const visibleMembers = selectedTeamId ? members.filter(member => member.teamId === selectedTeamId) : members;
  const activeMembers = visibleMembers.filter(member => member.status === 'active');
  const completeCount = activeMembers.filter(member => member.onboardingComplete).length;
  const completionRate = activeMembers.length ? Math.round(100 * completeCount / activeMembers.length) : null;
  const pendingMembers = activeMembers
    .filter(member => !member.onboardingComplete)
    .sort((a, b) => {
      const lastReminderA = a.lastRemindedAt ? Date.parse(a.lastRemindedAt) : 0;
      const lastReminderB = b.lastRemindedAt ? Date.parse(b.lastRemindedAt) : 0;
      return lastReminderA - lastReminderB || a.name.localeCompare(b.name);
    });
  const neverReminded = pendingMembers.filter(member => !member.lastRemindedAt).length;
  const allTeamDocumentCount = documents.filter(document => document.teamIds === null).length;
  const visibleDocumentCount = selectedTeamId
    ? documents.filter(document => document.teamIds === null || document.teamIds.includes(selectedTeamId)).length
    : documents.length;
  const teamStats = visibleTeams.map(team => {
    const teamMembers = activeMembers.filter(member => member.teamId === team.id);
    const teamComplete = teamMembers.filter(member => member.onboardingComplete).length;
    return {
      ...team,
      activeCount: teamMembers.length,
      completeCount: teamComplete,
      targetedDocuments: documents.filter(document => document.teamIds?.includes(team.id)).length,
    };
  });

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 text-slate-800 sm:px-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">Team analytics</h2>
          <p className="mt-1 text-sm text-slate-600">
            Track onboarding progress, reminder history, and document access by team.
          </p>
        </div>
        <div className="min-w-48">
          <label htmlFor="analytics-team" className="mb-1 block text-sm font-medium text-slate-700">Team</label>
          <select
            id="analytics-team"
            value={selectedTeamId}
            onChange={event => setSelectedTeamId(event.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            <option value="">All teams</option>
            {teams.map(team => <option key={team.id} value={team.id}>{team.name}</option>)}
          </select>
        </div>
      </div>

      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Metric
          label="Active members"
          value={activeMembers.length}
          detail={`${memberCount(visibleMembers.length - activeMembers.length)} offboarded`}
          icon={Users}
        />
        <Metric
          label="Onboarding complete"
          value={completionRate === null ? '—' : `${completionRate}%`}
          detail={activeMembers.length ? `${completeCount} of ${memberCount(activeMembers.length)}` : 'No active members'}
          icon={ClipboardCheck}
        />
        <Metric
          label="Onboarding pending"
          value={pendingMembers.length}
          detail={`${neverReminded} waiting for a first reminder`}
          icon={Bell}
        />
        <Metric
          label="Documents available"
          value={visibleDocumentCount}
          detail={`${allTeamDocumentCount} shared with all teams`}
          icon={BookOpen}
        />
      </dl>

      <div className="grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="analytics-onboarding" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 id="analytics-onboarding" className="text-base font-bold text-slate-900">Onboarding progress</h3>
          <ul className="mt-2 divide-y divide-slate-100">
            {teamStats.map(team => (
              <li key={team.id} className="py-3">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <span className="text-sm font-semibold text-slate-900">{team.name}</span>
                  <span className="text-sm tabular-nums text-slate-600">
                    {team.activeCount ? `${team.completeCount} of ${team.activeCount} complete` : 'No active members'}
                  </span>
                </div>
                {team.activeCount > 0 && (
                  <div
                    role="progressbar"
                    aria-label={`${team.name} onboarding completion`}
                    aria-valuemin={0}
                    aria-valuemax={team.activeCount}
                    aria-valuenow={team.completeCount}
                    aria-valuetext={`${team.completeCount} of ${memberCount(team.activeCount)} complete`}
                    className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"
                  >
                    <div className="h-full rounded-full bg-sky-700" style={{ width: `${100 * team.completeCount / team.activeCount}%` }} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="analytics-documents" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 id="analytics-documents" className="text-base font-bold text-slate-900">Document access</h3>
          <ul className="mt-2 divide-y divide-slate-100">
            {teamStats.map(team => {
              const total = allTeamDocumentCount + team.targetedDocuments;
              return (
                <li key={team.id} className="flex items-baseline justify-between gap-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{team.name}</p>
                    <p className="mt-1 text-sm text-slate-600">
                      {allTeamDocumentCount} shared with all teams · {team.targetedDocuments} shared with selected teams
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold tabular-nums text-slate-900">
                    {total} {total === 1 ? 'document' : 'documents'}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <section aria-labelledby="analytics-follow-up" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 id="analytics-follow-up" className="text-base font-bold text-slate-900">Onboarding follow-up</h3>
        {pendingMembers.length === 0 ? (
          <p className="mt-2 text-sm text-slate-600">No active members have pending onboarding.</p>
        ) : (
          <>
            <p className="mt-1 text-sm text-slate-600">People waiting for their first reminder appear first.</p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 text-slate-600">
                  <tr>
                    <th scope="col" className="px-3 pb-2 font-medium first:pl-0">Name</th>
                    <th scope="col" className="px-3 pb-2 font-medium">Team</th>
                    <th scope="col" className="px-3 pb-2 font-medium">Last reminder</th>
                    <th scope="col" className="px-3 pb-2 text-right font-medium last:pr-0">Reminders</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {pendingMembers.map(member => (
                    <tr key={member.id}>
                      <th scope="row" className="px-3 py-3 pl-0 font-semibold text-slate-900">
                        {member.name}
                        <span className="block font-normal text-slate-600">{member.role}</span>
                      </th>
                      <td className="px-3 py-3">{teams.find(team => team.id === member.teamId)?.name}</td>
                      <td className="px-3 py-3">
                        {member.lastRemindedAt ? (
                          <time dateTime={member.lastRemindedAt}>{reminderDate.format(new Date(member.lastRemindedAt))}</time>
                        ) : 'No reminder yet'}
                      </td>
                      <td className="py-3 pl-3 text-right tabular-nums">{member.reminderCount ?? 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
