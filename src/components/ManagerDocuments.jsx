import React, { useState } from 'react';
import { ExternalLink, FileText, Plus } from 'lucide-react';
import ManagerDialog, { dangerButtonClass, fieldClass, primaryButtonClass, secondaryButtonClass } from './ManagerDialog';

const systems = ['SharePoint', 'Confluence', 'Azure DevOps', 'Corporate Intranet', 'Other'];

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

function DocumentDialog({ document, teams, onSave, onClose }) {
  const [allTeams, setAllTeams] = useState(document?.teamIds == null);
  const [selectedTeamIds, setSelectedTeamIds] = useState(document?.teamIds ?? []);
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (!allTeams && selectedTeamIds.length === 0) {
      setError('Select at least one team.');
      return;
    }

    const teamIds = allTeams ? null : selectedTeamIds;
    if (document) {
      const message = onSave({ teamIds });
      if (message) setError(message);
      return;
    }

    const data = new FormData(event.currentTarget);
    const title = data.get('title').trim();
    const url = data.get('url').trim();

    if (!title) {
      setError('Enter a document title.');
      return;
    }

    if (!/^https?:\/\//i.test(url) || !URL.canParse(url)) {
      setError('Enter a valid HTTP or HTTPS document link.');
      return;
    }

    const message = onSave({
      title,
      url,
      system: data.get('system'),
      category: data.get('category').trim() || 'Team reference',
      description: data.get('description').trim(),
      teamIds,
    });
    if (message) setError(message);
  }

  const title = document ? 'Change document sharing' : 'Add document';
  return (
    <ManagerDialog title={title} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {document ? (
          <p className="text-sm text-slate-600">{document.title}</p>
        ) : (
          <>
            <label className="block space-y-1 text-sm font-semibold">
              <span>Document title</span>
              <input name="title" required className={fieldClass} />
            </label>
            <label className="block space-y-1 text-sm font-semibold">
              <span>Document link</span>
              <input name="url" type="url" placeholder="https://…" required className={fieldClass} />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1 text-sm font-semibold">
                <span>Source system</span>
                <select name="system" className={fieldClass}>
                  {systems.map(system => <option key={system}>{system}</option>)}
                </select>
              </label>
              <label className="block space-y-1 text-sm font-semibold">
                <span>Category (optional)</span>
                <input name="category" placeholder="Team reference" className={fieldClass} />
              </label>
            </div>
            <label className="block space-y-1 text-sm font-semibold">
              <span>Description (optional)</span>
              <textarea name="description" rows={2} className={fieldClass} />
            </label>
          </>
        )}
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
          <button type="submit" className={primaryButtonClass}>{document ? 'Save sharing' : 'Add document'}</button>
        </div>
      </form>
    </ManagerDialog>
  );
}

export default function ManagerDocuments({ documents, teams, onAddDocument, onUpdateDocumentTeams, onRemoveDocument }) {
  const [audience, setAudience] = useState('');
  const [showAddDocument, setShowAddDocument] = useState(false);
  const [editingDocument, setEditingDocument] = useState(null);
  const [removingDocument, setRemovingDocument] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');
  const teamNames = Object.fromEntries(teams.map(team => [team.id, team.name]));
  const visibleDocuments = audience
    ? documents.filter(document => document.teamIds == null || document.teamIds.includes(audience))
    : documents;

  function handleAddDocument(document) {
    const error = onAddDocument(document);
    if (error) return error;

    setAudience('');
    setShowAddDocument(false);
    setStatusMessage(`Added ${document.title}.`);
  }

  function handleUpdateSharing({ teamIds }) {
    const error = onUpdateDocumentTeams(editingDocument.id, teamIds);
    if (error) return error;

    setEditingDocument(null);
    setStatusMessage(`Sharing updated for ${editingDocument.title}.`);
  }

  function handleRemoveDocument() {
    onRemoveDocument(removingDocument.id);
    setRemovingDocument(null);
    setStatusMessage(`Removed ${removingDocument.title} from Team documents.`);
  }

  return (
    <section aria-labelledby="documents-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 id="documents-heading" className="flex items-center gap-2 text-base font-bold text-slate-900">
            <FileText aria-hidden="true" className="h-5 w-5 text-sky-700" />
            Team documents
          </h3>
          <p className="mt-1 text-sm text-slate-600">Share document links in team work hubs.</p>
        </div>
        <button type="button" onClick={() => setShowAddDocument(true)} className={primaryButtonClass}>
          <Plus aria-hidden="true" className="h-4 w-4" />
          Add document
        </button>
      </div>

      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <label className="block w-full max-w-xs space-y-1 text-xs font-semibold text-slate-700">
          <span>Filter by team</span>
          <select value={audience} onChange={event => setAudience(event.target.value)} className={fieldClass}>
            <option value="">All documents</option>
            {teams.map(team => <option key={team.id} value={team.id}>{team.name}</option>)}
          </select>
        </label>
        <span className="text-xs text-slate-600">{visibleDocuments.length} {visibleDocuments.length === 1 ? 'document' : 'documents'}</span>
      </div>
      <p role="status" className={statusMessage ? 'mb-3 rounded-lg bg-sky-50 px-3 py-2 text-sm text-sky-900' : ''}>
        {statusMessage}
      </p>

      {visibleDocuments.length === 0 && <p className="text-sm text-slate-600">No documents for this view.</p>}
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
              <p className="mt-1 text-xs text-slate-600">{document.system} · {document.category}</p>
              <div className="mt-2 flex flex-wrap gap-1.5" aria-label="Shared with">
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
                aria-label={`Edit sharing for ${document.title}`}
                onClick={() => setEditingDocument(document)}
                className="rounded-md px-2.5 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-50"
              >
                Edit sharing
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

      {(showAddDocument || editingDocument) && (
        <DocumentDialog
          document={editingDocument}
          teams={teams}
          onSave={editingDocument ? handleUpdateSharing : handleAddDocument}
          onClose={() => {
            setShowAddDocument(false);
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
