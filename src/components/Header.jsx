import React from 'react';
import { 
  UserCheck, 
  Layers, 
  Globe,
  BarChart3
} from 'lucide-react';

export default function Header({ 
  currentPersona, 
  personas,
  onSelectPersona,
  isManager,
  activeTab, 
  setActiveTab,
  language,
  setLanguage
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-700 bg-[#002A3A] text-white shadow-md">
      {/* Ontario Government Standard Top Ribbon */}
      <div className="bg-[#001B26] text-xs py-1.5 px-4 sm:px-6 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="font-semibold tracking-wider text-slate-300">ONTARIO PUBLIC SERVICE</span>
            <span aria-hidden="true" className="text-slate-400">|</span>
            <span className="text-slate-300 hidden md:inline">Ministry of Public and Business Service Delivery and Procurement (MPBSDP)</span>
            <span className="text-slate-300 md:hidden">MPBSDP</span>
          </div>
          <button
            type="button"
            onClick={() => setLanguage(language === 'EN' ? 'FR' : 'EN')}
            className="flex items-center space-x-1 text-slate-300 hover:text-white transition-colors"
          >
            <Globe aria-hidden="true" className="w-3.5 h-3.5 text-sky-400" />
            <span className="font-semibold underline" lang={language === 'EN' ? 'fr' : 'en'}>{language === 'EN' ? 'Français' : 'English'}</span>
          </button>
        </div>
      </div>

      {/* Main Navigation & Title */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Brand & Project Identity */}
        <div className="flex items-center space-x-3.5">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sky-500 to-teal-400 flex items-center justify-center font-bold text-slate-900 shadow-md">
            <Layers className="w-6 h-6 text-slate-950" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                OPS RELAY
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-400/30">
                  Knowledge Portal
                </span>
              </h1>
            </div>
            <p className="text-xs text-slate-300">
              {language === 'EN' 
                ? 'A clearer path to team knowledge • Authoritative & federated' 
                : 'Un chemin plus clair vers le savoir d’équipe • Autorisé et fédéré'}
            </p>
          </div>
        </div>

        {/* View Switcher Tabs (Clean, User-Friendly) */}
        <div className="flex max-w-full flex-wrap items-center gap-1.5 bg-slate-900/60 p-1 rounded-xl border border-slate-700/60 self-start md:self-auto">
          <button
            type="button"
            aria-pressed={activeTab === 'dashboard'}
            onClick={() => setActiveTab('dashboard')}
            className={`px-2.5 py-2 sm:px-4 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all ${
              activeTab === 'dashboard'
                ? 'bg-sky-700 text-white shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <UserCheck aria-hidden="true" className="w-3.5 h-3.5" />
            <span>
              {language === 'FR'
                ? (isManager ? 'Tableau de gestion' : 'Mon espace de travail')
                : (isManager ? 'Management Dashboard' : 'My Work Hub')}
            </span>
          </button>
          {isManager && (
            <button
              type="button"
              aria-pressed={activeTab === 'analytics'}
              onClick={() => setActiveTab('analytics')}
              className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                activeTab === 'analytics'
                  ? 'bg-sky-700 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <BarChart3 aria-hidden="true" className="w-3.5 h-3.5 text-teal-300" />
              <span>{language === 'FR' ? 'Analytique d’équipe' : 'Team Analytics'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Demo role switcher */}
      <div className="bg-[#002230] border-t border-slate-800 px-4 sm:px-6 py-2">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-2">
          <span className="shrink-0 font-bold text-sky-400 uppercase tracking-wider text-[11px]">
            {language === 'FR' ? 'Vue démo' : 'Demo view'}
          </span>

          <div className="flex min-w-0 items-center space-x-2 overflow-x-auto p-1" role="group" aria-label={language === 'FR' ? 'Vue démo' : 'Demo view'}>
            {personas.map((persona) => {
              const isSelected = currentPersona.id === persona.id;
              return (
                <button
                  key={persona.id}
                  type="button"
                  onClick={() => onSelectPersona(persona.id)}
                  aria-pressed={isSelected}
                  className={`flex shrink-0 items-center gap-1 px-2 py-1 rounded-full text-xs font-medium sm:gap-2 sm:px-3 ${
                    isSelected
                      ? 'bg-sky-500 text-slate-950 font-bold shadow-sm ring-2 ring-sky-300'
                      : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 border border-slate-700'
                  }`}
                >
                  <span aria-hidden="true" className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    isSelected ? 'bg-slate-900 text-sky-300' : 'bg-slate-700 text-slate-200'
                  }`}>
                    {persona.avatar}
                  </span>
                  <span>{persona.name}</span>
                  <span className="hidden text-[10px] md:inline">({persona.role})</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
