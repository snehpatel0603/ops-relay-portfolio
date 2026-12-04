import React, { useState } from 'react';
import { ExternalLink, FileText, Plus, Sparkles } from 'lucide-react';
import ManagerDialog, { dangerButtonClass, fieldClass, primaryButtonClass, secondaryButtonClass } from './ManagerDialog';

const systems = ['SharePoint', 'Confluence', 'Azure DevOps', 'Corporate Intranet', 'GitHub Spec Kit', 'Other'];

function SharingOptions({ allTeams, setAllTeams, selectedTeamIds, setSelectedTeamIds, teams }) {
  return (
    <fieldset className="space-y-2">
      <legend className="mb-1 text-sm font-semibold">Who can see this document?</legend>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={allTeams}
          className={allTeams ? primaryButtonClass : secondaryButtonClass}
          onClick={() => setAllTeams(true)}
        >
          All teams
        </button>
        <button
          type="button"
          aria-pressed={!allTeams}
          className={!allTeams ? primaryButtonClass : secondaryButtonClass}
          onClick={() => setAllTeams(false)}
        >
          Select teams
        </button>
      </div>
      {!allTeams && (
        <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-3">
          {teams.map(team => (
            <label key={team.id} className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                className="h-4 w-4 accent-sky-700"
                checked={selectedTeamIds.includes(team.id)}
                onChange={(event) => {
                  const { checked } = event.target;
                  setSelectedTeamIds(ids => checked ? [...ids, team.id] : ids.filter(id => id !== team.id));
                }}
              />
              {team.name}
            </label>
          ))}
        </div>
      )}
    </fieldset>
  );
}

function DocumentDialog({ document, defaultSystem = 'SharePoint', teams, onSave, onClose }) {
  const initialSystem = document?.system || defaultSystem;
  const sourceSystems = systems.includes(initialSystem) ? systems : [initialSystem, ...systems];
  const initialUrl = document?.url ?? '';
  const hasBundledGuideUrl = initialUrl.startsWith(`${import.meta.env.BASE_URL}guides/`);
  const isInitialSkill = document?.kind === 'spec-kit' || initialSystem === 'GitHub Spec Kit';
  const [system, setSystem] = useState(initialSystem);
  const [allTeams, setAllTeams] = useState(document?.teamIds == null);
  const [selectedTeamIds, setSelectedTeamIds] = useState(document?.teamIds ?? []);
  const [error, setError] = useState('');
  const isSpecKit = system === 'GitHub Spec Kit' || (document?.kind === 'spec-kit' && system === document.system);

  function handleSubmit(event) {
    event.preventDefault();
    if (!allTeams && selectedTeamIds.length === 0) {
      setError('Select at least one team.');
      return;
    }

    const teamIds = allTeams ? null : selectedTeamIds;
    const data = new FormData(event.currentTarget);
    const title = data.get('title').trim();
    const url = data.get('url').trim();

    if (!title) {
      setError('Enter a title.');
      return;
    }

    const keepBundledGuideUrl = hasBundledGuideUrl && url === initialUrl;
    if (!keepBundledGuideUrl && (!/^https?:\/\//i.test(url) || !URL.canParse(url))) {
      setError('Enter a valid HTTP or HTTPS link.');
      return;
    }

    const specRole = isSpecKit ? (data.get('specRole')?.trim() || '') : '';
    const skillPrompt = isSpecKit ? (data.get('skillPrompt')?.trim() || '') : '';

    const message = onSave({
      title,
      url: keepBundledGuideUrl ? undefined : url,
      system,
      category: data.get('category').trim() || (isSpecKit ? 'Spec Kit & Skills' : 'Team reference'),
      description: data.get('description').trim(),
      kind: isSpecKit ? 'spec-kit' : undefined,
      specRole: specRole || undefined,
      skillPrompt: skillPrompt || undefined,
      teamIds,
    });
    if (message) setError(message);
  }

  const title = document
    ? (isInitialSkill ? 'Edit Spec Kit skill' : 'Edit document')
    : (isSpecKit ? 'Add Spec Kit skill' : 'Add document');

  return (
    <ManagerDialog title={title} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block space-y-1 text-sm font-semibold">
          <span>{isSpecKit ? 'Skill or spec title' : 'Document title'}</span>
          <input name="title" defaultValue={document?.title ?? ''} required className={fieldClass} />
        </label>
        <label className="block space-y-1 text-sm font-semibold">
          <span>{isSpecKit ? 'Spec source link (GitHub / SharePoint)' : 'Document link'}</span>
          <input name="url" type={hasBundledGuideUrl ? 'text' : 'url'} inputMode="url" defaultValue={initialUrl} placeholder="https://…" required className={fieldClass} />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block space-y-1 text-sm font-semibold">
            <span>Source system</span>
            <select name="system" value={system} onChange={event => setSystem(event.target.value)} className={fieldClass}>
              {sourceSystems.map(item => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="block space-y-1 text-sm font-semibold">
            <span>Category</span>
            <input
              name="category"
              defaultValue={document?.category ?? (isSpecKit ? 'Spec Kit & Skills' : '')}
              placeholder={isSpecKit ? 'Spec Kit & Skills' : 'Team reference'}
              className={fieldClass}
            />
          </label>
        </div>
        {isSpecKit && (
          <>
            <label className="block space-y-1 text-sm font-semibold">
              <span>Agent / team role</span>
              <input
                name="specRole"
                defaultValue={document?.specRole ?? ''}
                placeholder="e.g., Product Designer, Security / RAI, Data Architect"
                className={fieldClass}
              />
            </label>
            <label className="block space-y-1 text-sm font-semibold">
              <span>Copilot skill instruction (copied by team members)</span>
              <textarea
                name="skillPrompt"
                rows={3}
                defaultValue={document?.skillPrompt ?? ''}
                placeholder="Write the reusable spec or guardrail instruction team members copy into Copilot..."
                className={fieldClass}
              />
            </label>
          </>
        )}
        <label className="block space-y-1 text-sm font-semibold">
          <span>Description (optional)</span>
          <textarea name="description" rows={2} defaultValue={document?.description ?? ''} className={fieldClass} />
        </label>
        <SharingOptions
          allTeams={allTeams}
          setAllTeams={setAllTeams}
          selectedTeamIds={selectedTeamIds}
          setSelectedTeamIds={setSelectedTeamIds}
          teams={teams}
        />
        {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className={secondaryButtonClass}>Cancel</button>
          <button type="submit" className={primaryButtonClass}>
            {document ? 'Save changes' : (isSpecKit ? 'Add skill' : 'Add document')}
          </button>
        </div>
      </form>
    </ManagerDialog>
  );
}

export default function ManagerDocuments({ documents, teams, onAddDocument, onUpdateDocument, onUpdateDocumentTeams, onRemoveDocument }) {
  const [audience, setAudience] = useState('');
  const [resourceFilter, setResourceFilter] = useState('all');
  const [addMode, setAddMode] = useState(null);
  const [editingDocument, setEditingDocument] = useState(null);
  const [removingDocument, setRemovingDocument] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');
  const teamNames = Object.fromEntries(teams.map(team => [team.id, team.name]));
  const specKitCount = documents.filter(document => document.kind === 'spec-kit').length;
  const visibleDocuments = documents.filter(document => {
    const matchesTeam = !audience || document.teamIds == null || document.teamIds.includes(audience);
    const matchesKind = resourceFilter === 'all'
      || (resourceFilter === 'spec-kit' ? document.kind === 'spec-kit' : document.kind !== 'spec-kit');
    return matchesTeam && matchesKind;
  });

  function handleAddDocument(document) {
    const error = onAddDocument(document);
    if (error) return error;

    setAudience('');
    setAddMode(null);
    setStatusMessage(`Added ${document.title}.`);
  }

  function handleUpdateDocument(updates) {
    const error = onUpdateDocument
      ? onUpdateDocument(editingDocument.id, updates)
      : onUpdateDocumentTeams(editingDocument.id, updates.teamIds);
    if (error) return error;

    setEditingDocument(null);
    setStatusMessage(`Updated ${updates.title || editingDocument.title}.`);
  }

  function handleRemoveDocument() {
    onRemoveDocument(removingDocument.id);
    setRemovingDocument(null);
    setStatusMessage(`Removed ${removingDocument.title}.`);
  }

  return (
    <section aria-labelledby="documents-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 id="documents-heading" className="flex items-center gap-2 text-base font-bold text-slate-900">
            <FileText aria-hidden="true" className="h-5 w-5 text-sky-700" />
            Team documents &amp; Spec Kit
          </h3>
          <p className="mt-1 text-sm text-slate-600">Share authoritative documents and role-based Copilot skills across teams.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setAddMode('GitHub Spec Kit')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-violet-300 bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-900 hover:bg-violet-100"
          >
            <Sparkles aria-hidden="true" className="h-4 w-4 text-violet-700" />
            Add skill
          </button>
          <button type="button" onClick={() => setAddMode('SharePoint')} className={primaryButtonClass}>
            <Plus aria-hidden="true" className="h-4 w-4" />
            Add document
          </button>
        </div>
      </div>

      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-wrap items-end gap-3">
          <label className="block w-full min-w-44 max-w-xs space-y-1 text-xs font-semibold text-slate-700">
            <span>Filter by team</span>
            <select value={audience} onChange={event => setAudience(event.target.value)} className={fieldClass}>
              <option value="">All teams</option>
              {teams.map(team => <option key={team.id} value={team.id}>{team.name}</option>)}
            </select>
          </label>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by resource type">
            {[
              { id: 'all', label: 'All' },
              { id: 'docs', label: 'Documents' },
              { id: 'spec-kit', label: `Spec Kit (${specKitCount})` }
            ].map(tab => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={resourceFilter === tab.id}
                onClick={() => setResourceFilter(tab.id)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  resourceFilter === tab.id
                    ? 'border-sky-700 bg-sky-700 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <span className="text-xs text-slate-600">{visibleDocuments.length} {visibleDocuments.length === 1 ? 'item' : 'items'}</span>
      </div>
      <p role="status" className={statusMessage ? 'mb-3 rounded-lg bg-sky-50 px-3 py-2 text-sm text-sky-900' : ''}>
        {statusMessage}
      </p>

      {visibleDocuments.length === 0 && <p className="text-sm text-slate-600">No items for this view.</p>}
      <ul className="divide-y divide-slate-200">
        {visibleDocuments.map(document => (
          <li key={document.id} className="flex flex-wrap items-start justify-between gap-3 py-3">
            <div className="min-w-0 max-w-full flex-1 basis-52">
              <a
                href={document.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-baseline gap-1.5 break-words text-sm font-bold text-slate-900 hover:text-sky-800 hover:underline"
              >
                <span className="min-w-0">{document.title}</span>
                <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 shrink-0 self-center" />
              </a>
              <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
                {document.kind === 'spec-kit' && (
                  <span className="rounded bg-violet-700 px-1.5 py-0.5 text-[11px] font-semibold text-white">Spec Kit</span>
                )}
                {document.specRole && (
                  <span className="rounded border border-violet-200 bg-violet-50 px-1.5 py-0.5 text-[11px] font-semibold text-violet-800">
                    {document.specRole}
                  </span>
                )}
                <span>{document.system} · {document.category}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Shared with">
                {(document.teamIds == null ? ['All teams'] : document.teamIds.map(id => teamNames[id])).map(name => (
                  <span key={name} className="rounded-full bg-sky-50 px-2 py-0.5 text-xs font-semibold text-sky-900">
                    {name}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-1">
              <button
                type="button"
                aria-label={`Edit ${document.title}`}
                onClick={() => setEditingDocument(document)}
                className="rounded-md px-2.5 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-50"
              >
                Edit
              </button>
              <button
                type="button"
                aria-label={`Remove ${document.title}`}
                onClick={() => setRemovingDocument(document)}
                className="rounded-md px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50"
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      {(addMode || editingDocument) && (
        <DocumentDialog
          document={editingDocument}
          defaultSystem={addMode || 'SharePoint'}
          teams={teams}
          onSave={editingDocument ? handleUpdateDocument : handleAddDocument}
          onClose={() => {
            setAddMode(null);
            setEditingDocument(null);
          }}
        />
      )}
      {removingDocument && (
        <ManagerDialog title="Remove document?" onClose={() => setRemovingDocument(null)}>
          <p className="mb-5 break-words text-sm text-slate-600">
            The link to {removingDocument.title} will be removed from the team work hubs.
          </p>
          <div className="flex justify-end gap-2">
            <button type="button" autoFocus onClick={() => setRemovingDocument(null)} className={secondaryButtonClass}>Cancel</button>
            <button type="button" onClick={handleRemoveDocument} className={dangerButtonClass}>Remove document</button>
          </div>
        </ManagerDialog>
      )}
    </section>
  );
}
