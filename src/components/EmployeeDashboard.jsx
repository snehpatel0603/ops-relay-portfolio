import { useState } from 'react';
import { ArrowRight, Bell, CheckCircle2, ExternalLink, FileText, Flag, Search, Sparkles } from 'lucide-react';
import { FEDERATED_SOURCES, TEAMS } from '../data/mockData';

export default function EmployeeDashboard({
  persona,
  sharedDocuments = FEDERATED_SOURCES.filter(document => document.teamIds === null || document.teamIds.includes(persona.teamId)),
  onboardingTasks = persona.onboardingTasks,
  onToggleTask,
  reminderAt,
  onOpenFlagModal,
  onAskQuestion,
  highContrast
}) {
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [quickQuery, setQuickQuery] = useState('');

  const teamName = TEAMS.find(team => team.id === persona.teamId)?.name;
  const completedTasks = onboardingTasks.filter(task => task.done).length;
  const progress = onboardingTasks.length ? Math.round(100 * completedTasks / onboardingTasks.length) : 100;
  const categories = [...new Set(sharedDocuments.map(document => document.category).filter(Boolean))].sort();
  const query = search.trim().toLowerCase();
  const documents = sharedDocuments.filter(document =>
    (!category || document.category === category) &&
    [document.title, document.description, document.system].some(value => value?.toLowerCase().includes(query))
  );

  const panelColor = highContrast ? 'border-yellow-400 bg-zinc-950 text-white' : 'border-slate-200 bg-white text-slate-900';
  const mutedText = highContrast ? 'text-slate-200' : 'text-slate-600';
  const linkColor = highContrast ? 'text-yellow-300' : 'text-sky-700';
  const inputClass = `w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 ${panelColor}`;

  const askQuestion = (event) => {
    event.preventDefault();
    onAskQuestion(quickQuery.trim());
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
      <section className={`rounded-2xl border bg-[#002A3A] px-5 py-6 text-white sm:px-6 ${highContrast ? 'border-yellow-400' : 'border-sky-900'}`} aria-labelledby="employee-name">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-lg font-bold" aria-hidden="true">{persona.avatar}</div>
          <div>
            <h2 id="employee-name" className="text-xl font-bold tracking-tight">{persona.name}</h2>
            <p className="mt-1 text-sm text-slate-200">{persona.role} · {teamName}</p>
          </div>
        </div>
      </section>

      {reminderAt && progress < 100 && (
        <div role="status" className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${highContrast ? 'border-yellow-400 bg-zinc-950 text-yellow-200' : 'border-amber-200 bg-amber-50 text-amber-950'}`}>
          <Bell className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p><strong>Onboarding reminder</strong><br />Your manager sent a reminder on {new Date(reminderAt).toLocaleDateString()} to finish the remaining steps below.</p>
        </div>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          <section className={`rounded-2xl border p-4 shadow-sm ${panelColor}`} aria-labelledby="documents-heading">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 id="documents-heading" className="text-base font-bold">Team Documents</h3>
              <span className={`text-xs ${mutedText}`}>{documents.length} {documents.length === 1 ? 'document' : 'documents'}</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
              <label className="relative">
                <span className="sr-only">Search documents</span>
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4" aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Search by title, description, or source"
                  value={search}
                  onChange={event => setSearch(event.target.value)}
                  className={`${inputClass} pl-9`}
                />
              </label>
              <label>
                <span className="sr-only">Document category</span>
                <select value={category} onChange={event => setCategory(event.target.value)} className={inputClass}>
                  <option value="">All categories</option>
                  {categories.map(name => <option key={name}>{name}</option>)}
                </select>
              </label>
            </div>
          </section>

          {documents.map(document => (
            <article key={document.id} className={`rounded-xl border p-4 shadow-sm ${panelColor}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {document.system && (
                    <span className={`rounded px-2 py-0.5 text-xs font-semibold text-white ${document.systemColor || 'bg-slate-700'}`}>{document.system}</span>
                  )}
                  <span className={`text-xs ${mutedText}`}>{document.category}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenFlagModal(document)}
                  className={`flex shrink-0 items-center gap-1 rounded px-2 py-1 text-xs hover:underline ${linkColor}`}
                  aria-label={`Flag an issue with ${document.title}`}
                >
                  <Flag className="h-3.5 w-3.5" aria-hidden="true" /> <span>Flag an issue</span>
                </button>
              </div>
              <h4 className="mt-2 text-base font-bold">{document.title}</h4>
              {document.description && <p className={`mt-1 text-sm leading-relaxed ${mutedText}`}>{document.description}</p>}
              <div className={`mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs ${highContrast ? 'border-zinc-700' : 'border-slate-100'}`}>
                <div className={`flex flex-wrap gap-x-3 gap-y-1 ${mutedText}`}>
                  {document.ownerBranch && <span>Owner <strong>{document.ownerBranch}</strong></span>}
                  {document.lastReviewed && <span>Reviewed {document.lastReviewed}</span>}
                </div>
                <a href={document.url} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 font-semibold hover:underline ${linkColor}`} aria-label={`Open ${document.title}`}>
                  Open document <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}

          {!documents.length && (
            <div className={`rounded-xl border border-dashed p-8 text-center text-sm ${panelColor}`}>
              <FileText className={`mx-auto mb-2 h-7 w-7 ${mutedText}`} aria-hidden="true" />
              {sharedDocuments.length ? 'No documents match your search.' : 'No documents have been shared with your team yet.'}
            </div>
          )}
        </div>

        <div className="space-y-5 lg:col-start-3 lg:row-start-1">
          <section className={`space-y-3 rounded-2xl border p-4 shadow-sm ${panelColor}`} aria-labelledby="onboarding-heading">
            <div className="flex items-center justify-between gap-2">
              <h3 id="onboarding-heading" className="text-base font-bold">Onboarding Checklist</h3>
              <strong className={`text-sm ${linkColor}`}>{progress}%</strong>
            </div>
            <progress value={completedTasks} max={onboardingTasks.length || 1} aria-labelledby="onboarding-heading" className="h-2 w-full [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-bar]:bg-slate-200 [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-sky-600" />
            <p className={`text-xs ${mutedText}`}>{completedTasks} of {onboardingTasks.length} steps complete</p>
            <ul className="space-y-2 pt-1">
              {onboardingTasks.map(task => (
                <li key={task.id}>
                  <label className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-2.5 text-sm ${highContrast ? 'border-zinc-700' : 'border-slate-200'}`}>
                    <input type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-sky-700" checked={task.done} onChange={() => onToggleTask(task.id)} />
                    <span>
                      <span className={task.done ? `line-through ${mutedText}` : 'font-medium'}>{task.text}</span>
                      <span className={`mt-0.5 block text-xs ${mutedText}`}>{task.source}</span>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
            {progress === 100 && <p className={`flex items-center gap-1.5 text-xs font-semibold ${highContrast ? 'text-yellow-300' : 'text-emerald-700'}`}><CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Onboarding complete</p>}
          </section>

          <section className={`rounded-2xl border p-4 shadow-sm ${panelColor}`} aria-labelledby="ask-heading">
            <h3 id="ask-heading" className="mb-3 flex items-center gap-2 text-base font-bold">
              <Sparkles className={`h-4 w-4 ${linkColor}`} aria-hidden="true" /> Ask OPS RELAY
            </h3>
            <form onSubmit={askQuestion} className="space-y-2">
              <label className="block">
                <span className="sr-only">Ask about team documents</span>
                <input type="text" placeholder="Ask about your team documents" value={quickQuery} onChange={event => setQuickQuery(event.target.value)} className={inputClass} />
              </label>
              <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#002A3A] px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800">
                Open Copilot <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
