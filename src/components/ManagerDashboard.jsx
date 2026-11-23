import React, { useState } from 'react';
import { 
  Users, 
  Layers, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Plus, 
  Trash2, 
  ExternalLink, 
  ShieldAlert, 
  Sparkles,
  ArrowUpRight,
  Filter,
  Check,
  Building
} from 'lucide-react';
import { TEAM_MEMBERS, FEDERATED_SOURCES, KAIZEN_QUEUE } from '../data/mockData';

export default function ManagerDashboard({ persona, onOpenLean }) {
  const [selectedPack, setSelectedPack] = useState('Cloud & Infrastructure Engineering');
  const [kaizenList, setKaizenList] = useState(KAIZEN_QUEUE);
  const [sources, setSources] = useState(FEDERATED_SOURCES);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSystem, setNewSystem] = useState('SharePoint');
  const [newUrl, setNewUrl] = useState('');

  const handleResolveKaizen = (id) => {
    setKaizenList(kaizenList.map(item => 
      item.id === id ? { ...item, status: 'Resolved' } : item
    ));
  };

  const handleAddSource = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newEntry = {
      id: `res-${Date.now()}`,
      title: newTitle,
      system: newSystem,
      systemColor: newSystem === 'Confluence' ? 'bg-blue-600' : newSystem === 'Azure DevOps' ? 'bg-sky-600' : 'bg-teal-700',
      category: 'Team Specific',
      roles: [selectedPack],
      ownerBranch: 'Enterprise Digital Platforms',
      ownerContact: 'marcus.vance@ontario.ca',
      lastReviewed: 'Just now',
      sensitivityLabel: 'Protected A',
      authoritative: true,
      url: newUrl || 'https://ontariogov.sharepoint.com',
      description: 'Manager-curated team reference linked directly into the federated knowledge index.'
    };

    setSources([newEntry, ...sources]);
    setNewTitle('');
    setNewUrl('');
    setShowAddModal(false);
  };

  const packSources = sources.filter(s => s.roles.includes(selectedPack));

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 py-6">
      
      {/* Management Overview Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                Team Management & Knowledge Stewardship
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-100 text-sky-800 border border-sky-200">
                Branch Manager View
              </span>
            </div>
            <p className="text-sm text-slate-600 mt-1">
              Curate role-based resource collections, monitor onboarding velocity, and resolve knowledge defects (Lean Kaizen).
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-center">
              <p className="text-xs text-slate-500">Team Size</p>
              <p className="text-lg font-bold text-slate-900">{TEAM_MEMBERS.length}</p>
            </div>
            <div className="bg-amber-50 p-2.5 rounded-xl border border-amber-200 text-center">
              <p className="text-xs text-amber-700">Onboarding</p>
              <p className="text-lg font-bold text-amber-900">2 Active</p>
            </div>
            <div className="bg-rose-50 p-2.5 rounded-xl border border-rose-200 text-center">
              <p className="text-xs text-rose-700">Flagged Docs</p>
              <p className="text-lg font-bold text-rose-900">
                {kaizenList.filter(k => k.status !== 'Resolved').length}
              </p>
            </div>
            <div className="bg-sky-50 p-2.5 rounded-xl border border-sky-200 text-center">
              <p className="text-xs text-sky-700">Duplicated Files</p>
              <p className="text-lg font-bold text-sky-900">0 (Zero)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Role Pack Curator & Kaizen Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left Column (2 Cols): Role Pack Curator Studio */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Role Pack Curator Studio */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-sky-600" />
                  Role Pack Curator (Just-in-Time Knowledge Delivery)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Attach or remove authoritative enterprise links for specific roles. Zero content re-uploading.
                </p>
              </div>

              <button
                onClick={() => setShowAddModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-semibold shadow-sm transition-colors self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Attach Enterprise Asset</span>
              </button>
            </div>

            {/* Pack Selector Pills */}
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-3 mb-4 overflow-x-auto">
              <span className="text-xs font-semibold text-slate-500">Selected Pack:</span>
              {[
                'Cloud & Infrastructure Engineering',
                'Procurement & Governance Lead',
                'Product Delivery'
              ].map(pack => (
                <button
                  key={pack}
                  onClick={() => setSelectedPack(pack)}
                  className={`text-xs px-3 py-1 rounded-full font-medium whitespace-nowrap transition-all ${
                    selectedPack === pack
                      ? 'bg-[#002A3A] text-white shadow-xs font-bold'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {pack}
                </button>
              ))}
            </div>

            {/* Attached Sources List */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Active Assets for {selectedPack} ({packSources.length})</span>
                <span>Rendered directly from author source</span>
              </div>

              {packSources.map(source => (
                <div 
                  key={source.id}
                  className="p-3.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded text-white ${source.systemColor}`}>
                        {source.system}
                      </span>
                      <span className="font-bold text-slate-900">{source.title}</span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Owner: <strong className="text-slate-700">{source.ownerBranch}</strong> • Last Reviewed: {source.lastReviewed}
                    </p>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0">
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 text-slate-500 hover:text-sky-700 rounded hover:bg-white"
                      title="Test Link"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      onClick={() => setSources(sources.filter(s => s.id !== source.id))}
                      className="p-1.5 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50"
                      title="Detach from Role Pack"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Team Roster & Onboarding Velocity Table */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-1">
              <Users className="w-5 h-5 text-sky-600" />
              Team Roster & Onboarding Velocity
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Real-time tracking of team member readiness and role-pack assignments.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 font-semibold uppercase tracking-wider">
                    <th className="pb-2">Team Member</th>
                    <th className="pb-2">Assigned Pack</th>
                    <th className="pb-2">Status</th>
                    <th className="pb-2">Start Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {TEAM_MEMBERS.map(member => (
                    <tr key={member.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-2.5 font-semibold text-slate-900">
                        {member.name}
                        <span className="block text-[11px] text-slate-400 font-normal">{member.role}</span>
                      </td>
                      <td className="py-2.5 text-slate-600">{member.pack}</td>
                      <td className="py-2.5">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          member.status.includes('100%')
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          {member.status}
                        </span>
                      </td>
                      <td className="py-2.5 text-slate-500">{member.joined}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Right Column (1 Col): Continuous Improvement (Kaizen) Queue */}
        <div className="space-y-5">
          
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <h3 className="text-sm font-bold text-slate-900">Kaizen Improvement Queue</h3>
              </div>
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                {kaizenList.filter(k => k.status !== 'Resolved').length} Active
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Issues flagged by employees or unindexed AI queries. Eliminates knowledge defects.
            </p>

            <div className="space-y-3">
              {kaizenList.map(item => (
                <div 
                  key={item.id}
                  className={`p-3 rounded-xl border text-xs transition-all ${
                    item.status === 'Resolved'
                      ? 'bg-emerald-50/40 border-emerald-200 opacity-60'
                      : 'bg-slate-50 border-slate-200 hover:border-amber-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-semibold text-slate-900">{item.title}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-100 text-rose-800 font-bold shrink-0">
                      {item.mudaType}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                    {item.details}
                  </p>

                  <div className="mt-2 text-[10px] text-slate-400 flex items-center justify-between">
                    <span>Source: {item.source}</span>
                    <span>Reported by: {item.reportedBy}</span>
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between">
                    {item.status === 'Resolved' ? (
                      <span className="text-emerald-700 font-bold flex items-center gap-1 text-[11px]">
                        <Check className="w-3.5 h-3.5" /> Resolved & Updated
                      </span>
                    ) : (
                      <>
                        <button
                          onClick={() => alert(`Notifying branch owner for: ${item.title}`)}
                          className="text-[11px] text-sky-700 hover:underline font-semibold"
                        >
                          Notify Branch
                        </button>
                        <button
                          onClick={() => handleResolveKaizen(item.id)}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-[11px] font-semibold transition-colors"
                        >
                          Resolve Defect
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Unresolved AI Queries Callout (Gaps in Public Knowledge) */}
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-4 rounded-2xl shadow-sm text-xs space-y-2">
            <div className="flex items-center space-x-1.5 text-amber-300 font-bold uppercase tracking-wider text-[10px]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Knowledge Gap Detector</span>
            </div>
            <h4 className="font-bold text-white">3 Employees Asked for TPON API Guidance</h4>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              The AI escalated queries because no authorized documentation exists for Transfer Payment Ontario API specs.
            </p>
            <button
              onClick={() => alert("Creating documentation task in Jira/Azure DevOps...")}
              className="mt-2 w-full py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold"
            >
              Commission Documentation in Confluence
            </button>
          </div>

        </div>

      </div>

      {/* Modal: Attach Enterprise Asset */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-xl animate-scaleIn">
            <h3 className="text-base font-bold text-slate-900 mb-1">
              Attach Enterprise Asset to Role Pack
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Add a link to an existing SharePoint library, Confluence space, or Azure repo. No files are copied.
            </p>

            <form onSubmit={handleAddSource} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Asset Title</label>
                <input
                  type="text"
                  placeholder="e.g. Ontario Digital Service Style Guide"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Host System (MCP Target)</label>
                <select
                  value={newSystem}
                  onChange={(e) => setNewSystem(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="SharePoint">SharePoint Online</option>
                  <option value="Confluence">Confluence Wiki</option>
                  <option value="Azure DevOps">Azure DevOps / Git</option>
                  <option value="Corporate Intranet">InsideOPS Intranet</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Authoritative Deep Link</label>
                <input
                  type="url"
                  placeholder="https://ontariogov.sharepoint.com/sites/..."
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded-lg text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-semibold shadow-sm"
                >
                  Attach via MCP
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
