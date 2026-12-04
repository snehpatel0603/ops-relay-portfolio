import { useState } from 'react';
import { Bell, Check, CheckCircle2, Copy, ExternalLink, FileText, Flag, Search, Sparkles } from 'lucide-react';
import { FEDERATED_SOURCES, TEAMS } from '../data/mockData';

function isIntranetUrl(url = '') {
  return /(?:^https?:\/\/)?(?:hrprod\.win\.gov\.on\.ca|infogo\.gov\.on\.ca|tmforte\.gov\.on\.ca|www\.ewrs\.gov\.on\.ca|intra\.)/i.test(url);
}

export default function EmployeeDashboard({
  persona,
  sharedDocuments = FEDERATED_SOURCES.filter(document => document.teamIds === null || document.teamIds.includes(persona.teamId)),
  onboardingTasks = persona.onboardingTasks,
  onToggleTask,
  reminderAt,
  onOpenFlagModal,
  language = 'EN'
}) {
  const [category, setCategory] = useState('');
  const [viewMode, setViewMode] = useState('all');
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const isFr = language === 'FR';

  async function copySkill(document) {
    try {
      await navigator.clipboard.writeText(document.skillPrompt);
      setCopiedId(document.id);
      setTimeout(() => setCopiedId(current => (current === document.id ? null : current)), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts.
    }
  }

  const teamName = TEAMS.find(team => team.id === persona.teamId)?.name;
  const completedTasks = onboardingTasks.filter(task => task.done).length;
  const progress = onboardingTasks.length ? Math.round(100 * completedTasks / onboardingTasks.length) : 100;
  const viewDocuments = sharedDocuments.filter(document =>
    viewMode === 'all' || (viewMode === 'spec-kit' ? document.kind === 'spec-kit' : document.kind !== 'spec-kit')
  );
  const categories = [...new Set(viewDocuments.map(document => document.category).filter(Boolean))].sort();
  const activeCategory = categories.includes(category) ? category : '';
  const specKitCount = sharedDocuments.filter(document => document.kind === 'spec-kit').length;
  const query = search.trim().toLowerCase();
  const documents = viewDocuments.filter(document =>
    (!activeCategory || document.category === activeCategory) &&
    [document.title, document.description, document.system, document.specRole].some(value => value?.toLowerCase().includes(query))
  );

  const panelColor = 'border-slate-200 bg-white text-slate-900';
  const mutedText = 'text-slate-600';
  const linkColor = 'text-sky-700';
  const inputClass = "w-full rounded-lg border border-slate-500 bg-white px-3 py-2 text-sm text-slate-900";

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
      <section className="rounded-2xl border bg-[#002A3A] px-5 py-6 text-white sm:px-6 border-sky-900" aria-labelledby="employee-name">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-lg font-bold" aria-hidden="true">{persona.avatar}</div>
          <div>
            <h2 id="employee-name" className="text-xl font-bold tracking-tight">{persona.name}</h2>
            <p className="mt-1 text-sm text-slate-200">{persona.role} · {teamName}</p>
          </div>
        </div>
      </section>

      {reminderAt && progress < 100 && (
        <div role="status" className="flex items-start gap-3 rounded-xl border p-4 text-sm border-amber-200 bg-amber-50 text-amber-950">
          <Bell className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p><strong>Onboarding reminder</strong><br />Your manager sent a reminder on {new Date(reminderAt).toLocaleDateString()} to finish the remaining steps below.</p>
        </div>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          <section className={`rounded-2xl border p-4 shadow-sm ${panelColor}`} aria-labelledby="documents-heading">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 id="documents-heading" className="text-base font-bold">
                {isFr ? 'Ressources et trousse de specs' : 'Team Resources & Spec Kit'}
              </h3>
              <span className={`text-xs ${mutedText}`}>
                {documents.length} {documents.length === 1 ? (isFr ? 'élément' : 'item') : (isFr ? 'éléments' : 'items')}
              </span>
            </div>
            <div className="mb-3 flex flex-wrap gap-1.5" role="group" aria-label={isFr ? 'Filtrer par type' : 'Filter by resource type'}>
              {[
                { id: 'all', label: isFr ? 'Tout' : 'All' },
                { id: 'docs', label: isFr ? 'Documents' : 'Documents' },
                { id: 'spec-kit', label: isFr ? `Trousse de specs (${specKitCount})` : `Spec Kit & Skills (${specKitCount})` }
              ].map(tab => {
                const active = viewMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setViewMode(tab.id);
                      setCategory('');
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-sky-700 bg-sky-700 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {tab.id === 'spec-kit' && <Sparkles className="h-3 w-3" aria-hidden="true" />}
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
              <label className="relative">
                <span className="sr-only">{isFr ? 'Rechercher des documents' : 'Search documents'}</span>
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4" aria-hidden="true" />
                <input
                  type="search"
                  placeholder={isFr ? 'Rechercher par titre, compétence ou source' : 'Search by title, skill, or source'}
                  value={search}
                  onChange={event => setSearch(event.target.value)}
                  className={`${inputClass} pl-9`}
                />
              </label>
              <label>
                <span className="sr-only">{isFr ? 'Catégorie' : 'Document category'}</span>
                <select value={activeCategory} onChange={event => setCategory(event.target.value)} className={inputClass}>
                  <option value="">{isFr ? 'Toutes les catégories' : 'All categories'}</option>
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
                  {document.specRole && (
                    <span className="rounded border px-2 py-0.5 text-xs font-semibold border-violet-200 bg-violet-50 text-violet-800">
                      {document.specRole}
                    </span>
                  )}
                  <span className={`text-xs ${mutedText}`}>{document.category}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenFlagModal(document)}
                  className={`flex shrink-0 items-center gap-1 rounded px-2 py-1 text-xs hover:underline ${linkColor}`}
                  aria-label={`Flag an issue with ${document.title}`}
                >
                  <Flag className="h-3.5 w-3.5" aria-hidden="true" /> <span>{isFr ? 'Signaler un problème' : 'Flag an issue'}</span>
                </button>
              </div>
              <h4 className="mt-2 text-base font-bold">{document.title}</h4>
              {document.description && <p className={`mt-1 text-sm leading-relaxed ${mutedText}`}>{document.description}</p>}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs border-slate-100">
                <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 ${mutedText}`}>
                  {document.ownerBranch && <span>{isFr ? 'Responsable' : 'Owner'} <strong>{document.ownerBranch}</strong></span>}
                  {document.lastReviewed && <span>{isFr ? 'Révisé' : 'Reviewed'} {document.lastReviewed}</span>}
                  {isIntranetUrl(document.url) && (
                    <span className="rounded px-1.5 py-0.5 text-[11px] font-medium bg-slate-100 text-slate-700">
                      OPS Intranet
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {document.skillPrompt && (
                    <button
                      type="button"
                      onClick={() => copySkill(document)}
                      className="inline-flex items-center gap-1 rounded-md border border-violet-200 bg-violet-50 px-2.5 py-1 font-semibold text-violet-800 transition-colors hover:bg-violet-100"
                    >
                      {copiedId === document.id ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{isFr ? 'Copié pour Copilot' : 'Copied for Copilot'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{isFr ? 'Copier pour Copilot' : 'Copy for Copilot'}</span>
                        </>
                      )}
                    </button>
                  )}
                  <a href={document.url} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 font-semibold hover:underline ${linkColor}`} aria-label={`Open ${document.title}`}>
                    {document.kind === 'spec-kit' ? (isFr ? 'Ouvrir la spec' : 'Open spec') : (isFr ? 'Ouvrir le document' : 'Open document')} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}

          {!documents.length && (
            <div className={`rounded-xl border border-dashed p-8 text-center text-sm ${panelColor}`}>
              <FileText className={`mx-auto mb-2 h-7 w-7 ${mutedText}`} aria-hidden="true" />
              {sharedDocuments.length ? (isFr ? 'Aucun élément ne correspond à votre recherche.' : 'No items match your search.') : 'No documents have been shared with your team yet.'}
            </div>
          )}
        </div>

        <div className="lg:col-start-3 lg:row-start-1">
          <section className={`space-y-3 rounded-2xl border p-4 shadow-sm ${panelColor}`} aria-labelledby="onboarding-heading">
            <div className="flex items-center justify-between gap-2">
              <h3 id="onboarding-heading" className="text-base font-bold">{isFr ? 'Liste d’intégration' : 'Onboarding Checklist'}</h3>
              <strong className={`text-sm ${linkColor}`}>{progress}%</strong>
            </div>
            <progress value={completedTasks} max={onboardingTasks.length || 1} aria-labelledby="onboarding-heading" className="h-2 w-full [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-bar]:bg-slate-200 [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-sky-600" />
            <p className={`text-xs ${mutedText}`}>{completedTasks} {isFr ? 'sur' : 'of'} {onboardingTasks.length} {isFr ? 'étapes terminées' : 'steps complete'}</p>
            <ul className="space-y-2 pt-1">
              {onboardingTasks.map(task => (
                <li key={task.id}>
                  <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border p-2.5 text-sm border-slate-200">
                    <input type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-sky-700" checked={task.done} onChange={() => onToggleTask(task.id)} />
                    <span>
                      <span className={task.done ? `line-through ${mutedText}` : 'font-medium'}>{task.text}</span>
                      <span className={`mt-0.5 block text-xs ${mutedText}`}>{task.source}</span>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
            {progress === 100 && <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700"><CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Onboarding complete</p>}
          </section>
        </div>
      </div>
    </div>
  );
}
