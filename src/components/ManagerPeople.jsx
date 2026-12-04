import React, { useState } from 'react';
import { Bell, Check, UserPlus, Users } from 'lucide-react';
import ManagerDialog, { dangerButtonClass, fieldClass, primaryButtonClass, secondaryButtonClass } from './ManagerDialog';

function AddMemberDialog({ teams, onAddMember, onClose }) {
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name').trim();
    const role = formData.get('role').trim();
    const email = formData.get('email').trim();
    const teamId = formData.get('teamId');

    if (!name || !role || !email) {
      setError('Enter a name, job title, and work email.');
      return;
    }

    const message = onAddMember({ name, role, teamId, email });
    if (message) setError(message);
  }

  return (
    <ManagerDialog title="Add user" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block space-y-1 text-sm font-semibold">
          <span>Full name</span>
          <input name="name" autoComplete="name" required className={fieldClass} />
        </label>
        <label className="block space-y-1 text-sm font-semibold">
          <span>Job title</span>
          <input name="role" autoComplete="organization-title" required className={fieldClass} />
        </label>
        <label className="block space-y-1 text-sm font-semibold">
          <span>Work email</span>
          <input name="email" type="email" autoComplete="email" required className={fieldClass} />
        </label>
        <label className="block space-y-1 text-sm font-semibold">
          <span>Team</span>
          <select name="teamId" defaultValue="" required className={fieldClass}>
            <option value="" disabled>Select a team</option>
            {teams.map(team => <option key={team.id} value={team.id}>{team.name}</option>)}
          </select>
        </label>
        {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className={secondaryButtonClass}>Cancel</button>
          <button type="submit" className={primaryButtonClass}>Add user</button>
        </div>
      </form>
    </ManagerDialog>
  );
}

function ChangeTeamDialog({ member, teams, onChangeTeam, onClose }) {
  const [teamId, setTeamId] = useState(member.teamId);
  const [error, setError] = useState('');
  const destinationRole = teamId !== member.teamId ? teams.find(team => team.id === teamId)?.defaultRole : null;

  function handleSubmit(event) {
    event.preventDefault();
    if (teamId === member.teamId) return;

    const message = onChangeTeam(member, teamId);
    if (message) setError(message);
  }

  return (
    <ManagerDialog title={`Change team for ${member.name}`} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <p className="text-sm text-slate-600">
          Moving this user updates their job title and document access. Their onboarding history stays with them.
        </p>
        <label className="block space-y-1 text-sm font-semibold">
          <span>New team</span>
          <select
            name="teamId"
            value={teamId}
            onChange={event => {
              setTeamId(event.target.value);
              setError('');
            }}
            required
            className={fieldClass}
          >
            {teams.map(team => (
              <option key={team.id} value={team.id}>
                {team.name}{team.id === member.teamId ? ' (current)' : ''}
              </option>
            ))}
          </select>
        </label>
        <div aria-live="polite" className="text-sm text-slate-600 empty:mt-0">
          {destinationRole && <>New job title: <strong>{destinationRole}</strong></>}
        </div>
        {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className={secondaryButtonClass}>Cancel</button>
          <button
            type="submit"
            disabled={teamId === member.teamId}
            className={`${primaryButtonClass} disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-600`}
          >
            Change team
          </button>
        </div>
      </form>
    </ManagerDialog>
  );
}

export default function ManagerPeople({
  members, teams, onAddMember, onChangeMemberTeam, onOffboardMember, onRemindMember, onCompleteOnboarding,
}) {
  const [showAddMember, setShowAddMember] = useState(false);
  const [transferringMember, setTransferringMember] = useState(null);
  const [offboardingMember, setOffboardingMember] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');
  const activeMembers = members.filter(member => member.status === 'active');
  const offboardedMembers = members.filter(member => member.status === 'offboarded');
  const teamNames = Object.fromEntries(teams.map(team => [team.id, team.name]));

  function handleAddMember(member) {
    const error = onAddMember(member);
    if (error) return error;

    setShowAddMember(false);
    setStatusMessage(`${member.name} was added to ${teamNames[member.teamId]}.`);
  }

  function handleOffboardMember(member) {
    onOffboardMember(member.id);
    setOffboardingMember(null);
    setStatusMessage(`${member.name} was offboarded.`);
  }

  function handleChangeTeam(member, teamId) {
    const error = onChangeMemberTeam(member.id, teamId);
    if (error) return error;

    setTransferringMember(null);
    setStatusMessage(`${member.name} moved to ${teamNames[teamId]}.`);
  }

  return (
    <section aria-labelledby="people-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h3 id="people-heading" className="flex items-center gap-2 text-base font-bold text-slate-900">
          <Users aria-hidden="true" className="h-5 w-5 text-sky-700" />
          People and onboarding
        </h3>
        <button type="button" onClick={() => setShowAddMember(true)} className={primaryButtonClass}>
          <UserPlus aria-hidden="true" className="h-4 w-4" />
          Add user
        </button>
      </div>

      <p role="status" className={statusMessage ? 'mb-3 rounded-lg bg-sky-50 px-3 py-2 text-sm text-sky-900' : ''}>
        {statusMessage}
      </p>

      {activeMembers.length === 0 && <p className="text-sm text-slate-600">No active team members.</p>}
      <ul className="divide-y divide-slate-200">
        {activeMembers.map(member => (
          <li key={member.id} className="flex flex-wrap items-start justify-between gap-3 py-3">
            <div className="min-w-0">
              <p className="break-words text-sm font-bold text-slate-900">{member.name}</p>
              <p className="break-words text-xs text-slate-600">{member.role} · {teamNames[member.teamId]}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${member.onboardingComplete ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'}`}>
                  {member.onboardingComplete ? 'Onboarding complete' : 'Onboarding incomplete'}
                </span>
                {member.reminderCount > 0 && (
                  <span className="text-xs text-slate-600">
                    {member.reminderCount} {member.reminderCount === 1 ? 'reminder' : 'reminders'} sent
                  </span>
                )}
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {!member.onboardingComplete && (
                <>
                  <button
                    type="button"
                    aria-label={`Remind ${member.name}`}
                    onClick={() => {
                      onRemindMember(member.id);
                      setStatusMessage(`In-app reminder sent to ${member.name}.`);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100"
                  >
                    <Bell aria-hidden="true" className="h-3.5 w-3.5" />
                    Remind
                  </button>
                  <button
                    type="button"
                    aria-label={`Mark onboarding complete for ${member.name}`}
                    onClick={() => {
                      onCompleteOnboarding(member.id);
                      setStatusMessage(`Onboarding marked complete for ${member.name}.`);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    <Check aria-hidden="true" className="h-3.5 w-3.5" />
                    Mark complete
                  </button>
                </>
              )}
              {teams.length > 1 && (
                <button
                  type="button"
                  aria-label={`Change team for ${member.name}`}
                  onClick={() => setTransferringMember(member)}
                  className="rounded-md px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Change team
                </button>
              )}
              <button
                type="button"
                aria-label={`Offboard ${member.name}`}
                onClick={() => setOffboardingMember(member)}
                className="rounded-md px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50"
              >
                Offboard
              </button>
            </div>
          </li>
        ))}
      </ul>

      {offboardedMembers.length > 0 && (
        <details className="mt-2 border-t border-slate-200 pt-3 text-sm">
          <summary className="cursor-pointer font-semibold text-slate-700">
            Offboarded users ({offboardedMembers.length})
          </summary>
          <ul className="mt-2 space-y-1 pl-4 text-xs text-slate-600">
            {offboardedMembers.map(member => (
              <li key={member.id}>{member.name} · {member.role} · {teamNames[member.teamId]}</li>
            ))}
          </ul>
        </details>
      )}

      {showAddMember && (
        <AddMemberDialog
          teams={teams}
          onAddMember={handleAddMember}
          onClose={() => setShowAddMember(false)}
        />
      )}
      {transferringMember && (
        <ChangeTeamDialog
          member={transferringMember}
          teams={teams}
          onChangeTeam={handleChangeTeam}
          onClose={() => setTransferringMember(null)}
        />
      )}
      {offboardingMember && (
        <ManagerDialog title={`Offboard ${offboardingMember.name}?`} onClose={() => setOffboardingMember(null)}>
          <p className="mb-5 text-sm text-slate-600">This removes the user from the active roster and keeps their offboarding record.</p>
          <div className="flex justify-end gap-2">
            <button type="button" autoFocus onClick={() => setOffboardingMember(null)} className={secondaryButtonClass}>Cancel</button>
            <button type="button" onClick={() => handleOffboardMember(offboardingMember)} className={dangerButtonClass}>
              Offboard user
            </button>
          </div>
        </ManagerDialog>
      )}
    </section>
  );
}
