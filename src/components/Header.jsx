import React from 'react';
import { 
  UserCheck, 
  Sparkles, 
  Layers, 
  Globe,
  Eye,
  BarChart3
} from 'lucide-react';
import { PERSONAS } from '../data/mockData';

export default function Header({ 
  currentPersona, 
  setCurrentPersona, 
  activeTab, 
  setActiveTab,
  highContrast,
  setHighContrast,
  language,
  setLanguage
}) {
  return (
    <header className={`border-b transition-colors ${
      highContrast 
        ? 'bg-black text-white border-yellow-400' 
        : 'bg-[#002A3A] text-white border-slate-700'
    } sticky top-0 z-40 shadow-md`}>
      {/* Ontario Government Standard Top Ribbon */}
      <div className="bg-[#001B26] text-xs py-1.5 px-4 sm:px-6 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="font-semibold tracking-wider text-slate-300">ONTARIO PUBLIC SERVICE</span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-300 hidden md:inline">Ministry of Public and Business Service Delivery and Procurement (MPBSDP)</span>
            <span className="text-slate-300 md:hidden">MPBSDP</span>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setLanguage(language === 'EN' ? 'FR' : 'EN')}
              className="flex items-center space-x-1 text-slate-300 hover:text-white transition-colors"
              title="French Language Services Act (FLSA) Compliant"
            >
              <Globe className="w-3.5 h-3.5 text-sky-400" />
              <span className="font-semibold underline">{language === 'EN' ? 'Français' : 'English'}</span>
            </button>
            <span className="text-slate-600">|</span>
            <button 
              onClick={() => setHighContrast(!highContrast)}
              className={`flex items-center space-x-1 px-2 py-0.5 rounded text-xs transition-colors ${
                highContrast ? 'bg-yellow-400 text-black font-bold' : 'text-slate-300 hover:text-white'
              }`}
              title="AODA / WCAG 2.1 AA Accessibility Toggle"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>AODA Contrast</span>
            </button>
          </div>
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
        <div className="flex items-center space-x-1.5 bg-slate-900/60 p-1 rounded-xl border border-slate-700/60 self-start md:self-auto">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all ${
              activeTab === 'dashboard'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>{currentPersona.id === 'marcus' ? 'Management Dashboard' : 'My Work Hub'}</span>
          </button>
          
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all ${
              activeTab === 'chat'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Ask OPS RELAY</span>
            <span className="relative flex h-2 w-2 ml-0.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </button>

          {currentPersona.id === 'marcus' && (
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                activeTab === 'analytics'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5 text-teal-300" />
              <span>Team Analytics</span>
            </button>
          )}
        </div>
      </div>

      {/* Demo Switcher Ribbon (The Pitch Controller) */}
      <div className="bg-[#002230] border-t border-slate-800 px-4 sm:px-6 py-2">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-2">
          <div className="flex items-center space-x-2 text-slate-300">
            <span className="font-bold text-sky-400 uppercase tracking-wider text-[11px]">Demo Role Switcher:</span>
            <span className="text-slate-400 hidden sm:inline">Experience the portal as:</span>
          </div>

          <div className="flex items-center space-x-2 overflow-x-auto pb-1 sm:pb-0">
            {Object.values(PERSONAS).map((persona) => {
              const isSelected = currentPersona.id === persona.id;
              return (
                <button
                  key={persona.id}
                  onClick={() => {
                    setCurrentPersona(persona);
                    if (persona.id === 'marcus') {
                      setActiveTab('dashboard');
                    } else if (activeTab === 'analytics') {
                      setActiveTab('dashboard');
                    }
                  }}
                  className={`flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-sky-500 text-slate-950 font-bold shadow-sm ring-2 ring-sky-300'
                      : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 border border-slate-700'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    isSelected ? 'bg-slate-900 text-sky-300' : 'bg-slate-700 text-slate-200'
                  }`}>
                    {persona.avatar}
                  </span>
                  <span>{persona.name}</span>
                  <span className={`text-[10px] opacity-75 hidden md:inline`}>
                    ({persona.id === 'alex' ? 'Cloud Tech' : persona.id === 'priya' ? 'Policy Analyst' : 'Team Lead'})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
