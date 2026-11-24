import React, { useState } from 'react';
import Header from './components/Header';
import EmployeeDashboard from './components/EmployeeDashboard';
import ManagerDashboard from './components/ManagerDashboard';
import ManagerAnalytics from './components/ManagerAnalytics';
import FloatingCopilot from './components/FloatingCopilot';
import KaizenFlagModal from './components/KaizenFlagModal';
import { PERSONAS, TEAMS } from './data/mockData';
import { canAccessDocument } from './utils/aiKnowledgeEngine';
import useTeamWorkspace from './data/useTeamWorkspace';
import { ShieldCheck, Sparkles } from 'lucide-react';

export default function App() {
  const workspace = useTeamWorkspace();
  const [personaId, setPersonaId] = useState(PERSONAS.tanmay.id);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [highContrast, setHighContrast] = useState(false);
  const [language, setLanguage] = useState('EN');
  const [flagModalSource, setFlagModalSource] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const currentPersona = workspace.personas.find(persona => persona.id === personaId) ?? PERSONAS.tanmay;
  const isManager = currentPersona.id === PERSONAS.tanmay.id;
  const sharedDocuments = workspace.documents.filter(document => canAccessDocument(document, currentPersona));
  const employeePeople = workspace.personas.filter(persona => persona.personaType === 'employee');

  function switchPersona(id) {
    setPersonaId(id);
    setActiveTab('dashboard');
  }

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-200 ${
      highContrast ? 'bg-black text-white' : 'bg-slate-100/70 text-slate-900'
    }`}>
      {/* Toast Notification */}
      {toastMessage && (
        <div role="status" className="fixed bottom-6 left-4 z-50 flex max-w-[calc(100%-6rem)] items-center space-x-2 rounded-xl border border-sky-400 bg-[#002A3A] px-4 py-2.5 text-xs font-semibold text-white shadow-xl sm:left-6">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main App Header with Demo Switcher */}
      <Header
        currentPersona={currentPersona}
        personas={workspace.personas}
        onSelectPersona={switchPersona}
        isManager={isManager}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        highContrast={highContrast}
        setHighContrast={setHighContrast}
        language={language}
        setLanguage={setLanguage}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'analytics' && isManager ? (
          <ManagerAnalytics members={workspace.members} teams={TEAMS} documents={workspace.documents} />
        ) : isManager ? (
          <ManagerDashboard
            persona={currentPersona}
            members={workspace.members}
            teams={TEAMS}
            documents={workspace.documents}
            onAddMember={workspace.addMember}
            onOffboardMember={workspace.offboardMember}
            onChangeMemberTeam={workspace.changeMemberTeam}
            onRemindMember={workspace.remindMember}
            onCompleteOnboarding={workspace.completeOnboarding}
            onAddDocument={workspace.addDocument}
            onUpdateDocumentTeams={workspace.updateDocumentTeams}
            onRemoveDocument={workspace.removeDocument}
          />
        ) : (
          <EmployeeDashboard
            key={currentPersona.id}
            persona={currentPersona}
            sharedDocuments={sharedDocuments}
            onboardingTasks={currentPersona.onboardingTasks}
            onToggleTask={taskId => workspace.toggleTask(currentPersona.id, taskId)}
            reminderAt={currentPersona.onboardingComplete ? null : currentPersona.lastRemindedAt}
            onOpenFlagModal={(source) => setFlagModalSource(source)}
            highContrast={highContrast}
          />
        )}
      </main>

      {/* Accessible Government Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 px-4 sm:px-6 text-xs text-slate-500 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <span className="font-bold text-slate-800 tracking-wide">OPS RELAY</span>
            <span>•</span>
            <span>Ontario Public Services Knowledge Portal</span>
            <span className="hidden md:inline">•</span>
            <span className="hidden md:inline text-slate-400">MPBSDP Enterprise Initiative</span>
          </div>
          <div className="flex items-center space-x-4 text-[11px]">
            <span className="text-slate-500">
              Federated Access Model • Zero Data Duplication
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-emerald-700 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" /> AODA & FIPPA Verified
            </span>
          </div>
        </div>
      </footer>

      <FloatingCopilot
        currentPersona={currentPersona}
        allDocuments={workspace.documents}
        people={employeePeople}
        teams={TEAMS}
        manager={PERSONAS.tanmay}
        onOpenFlagModal={setFlagModalSource}
        highContrast={highContrast}
      />

      {/* Kaizen Flag Modal */}
      {flagModalSource && (
        <KaizenFlagModal
          source={flagModalSource}
          onClose={() => setFlagModalSource(null)}
          onSubmitSuccess={() => showToast("Feedback submitted to branch content owner!")}
        />
      )}
    </div>
  );
}
