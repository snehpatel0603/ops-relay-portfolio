import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  ExternalLink, 
  Shield, 
  Calendar, 
  Building2, 
  AlertTriangle, 
  FileText, 
  Download, 
  Search, 
  Filter, 
  Sparkles,
  Link2,
  Clock,
  Lock,
  ArrowRight,
  Terminal,
  Code2,
  Server,
  Scale,
  BookOpen,
  Copy,
  Check
} from 'lucide-react';
import { FEDERATED_SOURCES, AUTHORITATIVE_TEMPLATES } from '../data/mockData';

export default function EmployeeDashboard({ 
  persona, 
  onOpenFlagModal, 
  onAskQuestion,
  highContrast,
  language 
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchFilter, setSearchFilter] = useState('');
  const [quickQuery, setQuickQuery] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);
  const [tasks, setTasks] = useState(persona.onboardingTasks || []);

  const isTechDomain = persona.personaType === 'technical';
  const isPolicyDomain = persona.personaType === 'policy';

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const completedCount = tasks.filter(t => t.done).length;
  const progressPercent = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 100;

  // Filter sources based on persona's assigned role pack and search
  const visibleSources = FEDERATED_SOURCES.filter(source => {
    const matchesRole = source.roles.includes(persona.assignedRolePack);
    const matchesCategory = selectedCategory === 'All' || source.category === selectedCategory;
    const matchesSearch = source.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
                          source.description.toLowerCase().includes(searchFilter.toLowerCase()) ||
                          source.system.toLowerCase().includes(searchFilter.toLowerCase());
    return matchesRole && matchesCategory && matchesSearch;
  });

  // Filter templates relevant to this domain
  const relevantTemplates = AUTHORITATIVE_TEMPLATES.filter(tmpl => 
    isTechDomain ? (tmpl.forRole === 'technical' || tmpl.id === 'tmpl-3') : (tmpl.forRole === 'policy' || tmpl.id === 'tmpl-1')
  );

  const handleCopyCli = () => {
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleQuickAsk = (e) => {
    e.preventDefault();
    onAskQuestion();
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 py-6 text-slate-800">
      
      {/* 1. DYNAMIC USER STORY BANNER (Shows judges the domain & problem context) */}
      <div className={`p-4 rounded-2xl border transition-all ${
        isTechDomain 
          ? 'bg-gradient-to-r from-slate-900 to-[#002A3A] text-white border-sky-800'
          : 'bg-gradient-to-r from-[#002A3A] to-slate-900 text-white border-teal-800'
      }`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                isTechDomain ? 'bg-sky-500/20 text-sky-300 border border-sky-400/30' : 'bg-teal-500/20 text-teal-300 border border-teal-400/30'
              }`}>
                {isTechDomain ? <Code2 className="w-3.5 h-3.5" /> : <Scale className="w-3.5 h-3.5" />}
                {persona.userStory?.tag}
              </span>
              <span className="text-xs text-slate-400">|</span>
              <span className="text-xs text-slate-300 font-medium">Domain: {persona.branch}</span>
            </div>

            <p className="text-sm font-semibold text-white leading-relaxed">
              <span className="text-slate-300 font-normal">"{persona.userStory?.asA}, I need </span>
              {persona.userStory?.iWant}
              <span className="text-slate-300 font-normal">, so that {persona.userStory?.soThat}"</span>
            </p>
          </div>

          <div className="shrink-0 bg-white/10 px-3 py-1.5 rounded-xl border border-white/10 text-right">
            <span className="text-[10px] text-slate-300 uppercase block font-semibold">Pain Point Eliminated</span>
            <span className="text-xs font-bold text-amber-300">
              {isTechDomain ? 'No 3-week link hunting' : 'No rejected C-drive templates'}
            </span>
          </div>
        </div>
      </div>

      {/* 2. ROLE & ONBOARDING PULSE */}
      <div className={`p-5 rounded-2xl border shadow-sm transition-all ${
        highContrast 
          ? 'bg-zinc-950 border-yellow-400 text-white' 
          : 'bg-white border-slate-200'
      }`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start space-x-4">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white text-xl font-bold shadow-md ${
              isTechDomain 
                ? 'bg-gradient-to-tr from-sky-600 to-indigo-600' 
                : 'bg-gradient-to-tr from-teal-600 to-emerald-600'
            }`}>
              {persona.avatar}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                  {persona.name}
                </h2>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                  <Lock className="w-3 h-3 text-emerald-600" /> Entra ID Verified
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
                  {persona.level}
                </span>
              </div>
              <p className="text-sm text-slate-600 mt-0.5">
                {persona.role} • <span className="font-medium text-slate-700">{persona.branch}</span>
              </p>
              <div className="flex items-center gap-2 mt-2 text-xs">
                <span className="flex items-center gap-1 font-medium text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                  <Link2 className="w-3.5 h-3.5" /> Assigned Pack: {persona.assignedRolePack}
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-500">
                  {isTechDomain ? 'Technical Engineering Profile' : 'Policy & Governance Profile'}
                </span>
              </div>
            </div>
          </div>

          {/* Onboarding Checklist Tracker */}
          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 min-w-[280px]">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1.5">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-sky-600" /> 
                {isTechDomain ? 'Tech Setup Milestones' : 'Policy Compliance Checklist'}
              </span>
              <span className="text-sky-700 font-bold">{progressPercent}%</span>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-sky-500 to-teal-500 h-full rounded-full transition-all duration-500" 
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
            <p className="text-[11px] text-slate-500 mt-1.5">
              {completedCount} of {tasks.length} essential onboarding steps completed
            </p>
          </div>
        </div>

        {/* Task Checklist Items */}
        <div className="mt-4 pt-4 border-t border-slate-100">
          <details className="group">
            <summary className="cursor-pointer text-xs font-semibold text-sky-700 hover:text-sky-800 flex items-center gap-1.5">
              <span>View Onboarding Tasks ({tasks.filter(t => !t.done).length} pending)</span>
              <span className="group-open:rotate-180 transition-transform">▼</span>
            </summary>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-3 pt-2">
              {tasks.map(task => (
                <div 
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  className={`flex items-start space-x-2.5 p-2 rounded-lg cursor-pointer border text-xs transition-colors ${
                    task.done ? 'bg-emerald-50/50 border-emerald-200 text-slate-600' : 'bg-white border-slate-200 hover:border-sky-300'
                  }`}
                >
                  {task.done ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <span className={task.done ? 'line-through text-slate-500' : 'font-medium text-slate-800'}>
                      {task.text}
                    </span>
                    <span className="ml-2 text-[10px] px-1.5 py-0.2 rounded bg-slate-100 text-slate-600 border border-slate-200">
                      {task.source}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </details>
        </div>
      </div>

      {/* 3. DOMAIN-SPECIFIC HERO MODULES */}

      {/* TECH DOMAIN: Pinned Workspaces & Quick CLI Setup */}
      {isTechDomain && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-2">
                <Server className="w-4 h-4 text-sky-600" />
                Active Technical Workspaces & Environments (Zero-Trust Entra ID)
              </span>
              <span className="text-[10px] bg-sky-50 text-sky-700 px-2 py-0.5 rounded font-semibold border border-sky-200">
                Connected via IAM
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {persona.technicalWorkspaces?.map((ws, i) => (
                <a
                  key={i}
                  href={ws.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-slate-200 hover:border-sky-400 hover:bg-slate-50 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">{ws.tier}</span>
                    <p className="font-bold text-slate-900 text-xs mt-0.5 group-hover:text-sky-700 transition-colors">{ws.name}</p>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">{ws.desc}</p>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px]">
                    <span className="text-emerald-700 font-semibold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> {ws.status}
                    </span>
                    <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-sky-600" />
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Developer CLI Helper */}
          <div className="bg-slate-900 text-slate-100 rounded-2xl border border-slate-800 p-4 shadow-sm flex flex-col justify-between font-mono text-xs">
            <div>
              <div className="flex items-center justify-between text-slate-400 text-[10px] mb-2 border-b border-slate-800 pb-1.5">
                <span className="flex items-center gap-1 font-bold text-sky-400">
                  <Terminal className="w-3.5 h-3.5" /> Developer Quick-Clone
                </span>
                <button 
                  onClick={handleCopyCli} 
                  className="hover:text-white flex items-center gap-1 text-[10px] text-slate-300"
                >
                  {copiedCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <p className="text-[11px] text-slate-400 font-sans mb-1.5">
                Authenticate with your OPS Entra ID and clone the core platform services:
              </p>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-[11px] text-sky-300 select-all overflow-x-auto">
                git clone https://dev.azure.com/ontario-mpbsdp/core-services.git
              </div>
            </div>
            <div className="mt-3 text-[10px] text-slate-500 font-sans">
              Access level: <strong className="text-slate-300">Protected B Contributor</strong>
            </div>
          </div>
        </div>
      )}

      {/* POLICY DOMAIN: Procurement Rules Quick Matrix */}
      {isPolicyDomain && (
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-2">
              <Scale className="w-4 h-4 text-teal-600" />
              2026 Centralized Procurement Thresholds (Executive Reference)
            </span>
            <span className="text-[10px] bg-teal-50 text-teal-700 px-2 py-0.5 rounded font-semibold border border-teal-200">
              Revised Oct 2026
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {persona.procurementRulesSummary?.map((rule, idx) => (
              <div key={idx} className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 text-xs">
                <span className="font-bold text-slate-900 text-sm block text-teal-800">{rule.threshold}</span>
                <p className="text-slate-600 mt-1 font-medium">{rule.requirement}</p>
                <div className="mt-2 pt-2 border-t border-slate-200 text-[11px] text-slate-500">
                  Approval: <strong className="text-slate-700">{rule.approval}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. MAIN FEDERATED ASSETS & TOOLS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left Column (2 Cols): Federated Resources Tailored to Domain */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* Search & Filter Header */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder={isTechDomain ? "Filter architecture, repos, or TRA checklists..." : "Filter directives, SOWs, or briefing standards..."}
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-800"
              />
            </div>
            <div className="flex items-center space-x-1.5">
              <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="text-xs text-slate-500 font-medium">
                {isTechDomain ? 'Tech Assets' : 'Governance Assets'}
              </span>
            </div>
          </div>

          {/* Source Cards */}
          <div className="space-y-3.5">
            <div className="flex items-center justify-between text-xs text-slate-500 px-1">
              <span className="font-semibold text-slate-700">
                Authoritative {isTechDomain ? 'Technical' : 'Policy'} Documents ({visibleSources.length})
              </span>
              <span>Authoritative Live Links • Never Duplicated</span>
            </div>

            {visibleSources.map((source) => (
              <div 
                key={source.id}
                className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow-md hover:border-sky-300 transition-all group"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center space-x-2">
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded text-white ${source.systemColor}`}>
                      {source.system}
                    </span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                      <Shield className="w-3 h-3" /> Authoritative
                    </span>
                    <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                      {source.sensitivityLabel}
                    </span>
                  </div>

                  {/* Kaizen Flag Button */}
                  <button
                    onClick={() => onOpenFlagModal(source)}
                    className="text-xs text-slate-400 hover:text-amber-600 flex items-center gap-1 px-2 py-1 rounded hover:bg-amber-50 transition-colors"
                    title="Report Outdated or Ambiguous Instruction"
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Flag Outdated</span>
                  </button>
                </div>

                <h3 className="text-base font-bold text-slate-900 mt-2 group-hover:text-sky-700 transition-colors">
                  {source.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {source.description}
                </p>

                {/* Metadata & Authoritative Ownership */}
                <div className="mt-3.5 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-slate-400" />
                      <strong className="text-slate-700">Branch:</strong> {source.ownerBranch}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <strong className="text-slate-700">Reviewed:</strong> {source.lastReviewed}
                    </span>
                  </div>

                  <a 
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-50 text-sky-700 hover:bg-sky-100 font-semibold rounded-lg text-xs transition-colors border border-sky-200"
                  >
                    <span>Open in {source.system}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}

            {visibleSources.length === 0 && (
              <div className="text-center py-10 bg-white rounded-xl border border-dashed border-slate-300">
                <FileText className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-sm font-semibold text-slate-700">No resources matched your filter</p>
                <p className="text-xs text-slate-500 mt-1">Try clearing your search terms.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column (1 Col): Domain Pinned Templates & Search */}
        <div className="space-y-5">
          
          {/* Subtle Quick Ask Box */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                Ask OPS RELAY
              </span>
              <span className="text-[10px] text-slate-400">{isTechDomain ? 'Architecture Q&A' : 'Directives Q&A'}</span>
            </div>
            
            <form onSubmit={handleQuickAsk} className="space-y-2">
              <input
                type="text"
                placeholder={isTechDomain ? "Ask about Azure tagging, TRA rules..." : "Ask about procurement, SOW forms..."}
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              <button
                type="submit"
                className="w-full py-1.5 px-3 bg-[#002A3A] hover:bg-slate-800 text-white rounded-lg text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors"
              >
                <span>Search Guidance</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

          {/* Authoritative Templates Dock Tailored to Domain */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <FileText className="w-4 h-4 text-sky-700" />
                <h3 className="text-sm font-bold text-slate-900">
                  {isTechDomain ? 'Engineering Templates' : 'Approved Policy Templates'}
                </h3>
              </div>
              <span className="text-[10px] font-semibold uppercase bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded border border-emerald-200">
                Official 2026
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-3">
              {isTechDomain 
                ? 'Certified baseline configs and security assessments.' 
                : 'Approved ministerial briefing and procurement forms.'}
            </p>

            <div className="space-y-2">
              {relevantTemplates.map(tmpl => (
                <div 
                  key={tmpl.id}
                  className="p-2.5 rounded-xl border border-slate-100 hover:border-slate-300 bg-slate-50 hover:bg-white transition-all flex items-center justify-between text-xs"
                >
                  <div className="min-w-0 pr-2">
                    <p className="font-semibold text-slate-800 truncate">{tmpl.name}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {tmpl.version} • {tmpl.owner}
                    </p>
                  </div>
                  <button
                    onClick={() => alert(`Downloading verified template: ${tmpl.name}`)}
                    className="p-1.5 text-sky-700 hover:bg-sky-50 rounded-lg transition-colors border border-sky-200"
                    title="Download Official Template"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Domain Support Contact */}
          <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 text-xs text-slate-600">
            <h4 className="font-bold text-slate-800 mb-1">
              {isTechDomain ? 'Architecture Review Board (ARB)' : 'Procurement Advisory Desk'}
            </h4>
            <p className="text-slate-500 leading-relaxed text-[11px]">
              {isTechDomain 
                ? 'For landing zone exemptions or security clearance assistance:' 
                : 'For procurement threshold exemptions or VOR queries:'}
            </p>
            <p className="mt-2 text-sky-700 font-medium">
              <a href={isTechDomain ? "mailto:arb-support@ontario.ca" : "mailto:procurement-policy@ontario.ca"} className="underline">
                {isTechDomain ? 'arb-support@ontario.ca' : 'procurement-policy@ontario.ca'}
              </a>
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
