import React, { useState } from 'react';
import Header from './components/Header';
import EmployeeDashboard from './components/EmployeeDashboard';
import ManagerDashboard from './components/ManagerDashboard';
import ManagerAnalytics from './components/ManagerAnalytics';
import FloatingCopilot from './components/FloatingCopilot';
import KaizenFlagModal from './components/KaizenFlagModal';
import LeanImpactModal from './components/LeanImpactModal';
import { ACCESSIBILITY_GUIDE } from './data/accessibilityGuide';
import { PERSONAS, TEAMS } from './data/mockData';
import { canAccessDocument } from './utils/aiKnowledgeEngine';
import useTeamWorkspace from './data/useTeamWorkspace';
import { Sparkles } from 'lucide-react';

export default function App() {
  const workspace = useTeamWorkspace();
  const [personaId, setPersonaId] = useState(PERSONAS.manager.id);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [language, setLanguage] = useState('EN');
  const [flagModalSource, setFlagModalSource] = useState(null);
  const [showLeanModal, setShowLeanModal] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const currentPersona = workspace.personas.find(persona => persona.id === personaId) ?? PERSONAS.manager;
  const isManager = currentPersona.id === PERSONAS.manager.id;
  const sharedDocuments = workspace.documents.filter(document => canAccessDocument(document, currentPersona));
  const accessibilityGuide = sharedDocuments.find(document => document.id === ACCESSIBILITY_GUIDE.id);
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
    <div className="min-h-screen flex flex-col font-sans bg-slate-100/70 text-slate-900">
      <a
        href="#main-content"
        lang={language === 'FR' ? 'fr' : undefined}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-slate-900"
      >
        {language === 'FR' ? 'Aller au contenu principal' : 'Skip to main content'}
      </a>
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
        language={language}
        setLanguage={setLanguage}
      />

      {/* Main Content Area */}
      <main id="main-content" tabIndex={-1} className="flex-1">
        {activeTab === 'analytics' && isManager ? (
          <ManagerAnalytics
            members={workspace.members}
            teams={TEAMS}
            documents={workspace.documents}
            language={language}
          />
        ) : isManager ? (
          <ManagerDashboard
            persona={currentPersona}
            members={workspace.members}
            teams={TEAMS}
            documents={workspace.documents}
            kaizenIssues={workspace.kaizenIssues}
            onResolveKaizenIssue={id => {
              workspace.resolveKaizenIssue(id);
              showToast('Kaizen issue marked resolved.');
            }}
            onNotifyOwner={issue => showToast(`Notification sent to branch owner for "${issue.source}".`)}
            onAddMember={workspace.addMember}
            onOffboardMember={workspace.offboardMember}
            onChangeMemberTeam={workspace.changeMemberTeam}
            onRemindMember={workspace.remindMember}
            onCompleteOnboarding={workspace.completeOnboarding}
            onAddDocument={workspace.addDocument}
            onUpdateDocument={workspace.updateDocument}
            onUpdateDocumentTeams={workspace.updateDocumentTeams}
            onRemoveDocument={workspace.removeDocument}
            language={language}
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
            language={language}
          />
        )}
      </main>

      {/* Accessible Government Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 px-4 sm:px-6 text-xs text-slate-600 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <span className="font-bold tracking-wide text-slate-800">OPS RELAY</span>
            <span>•</span>
            <span>Ontario Public Services Knowledge Portal</span>
            <span className="hidden md:inline">•</span>
            <span className="hidden md:inline">MPBSDP Enterprise Initiative</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px]">
            <button
              type="button"
              onClick={() => setShowLeanModal(true)}
              lang={language === 'FR' ? 'fr' : undefined}
              className="font-semibold text-sky-800 underline underline-offset-2 hover:text-sky-950"
            >
              {language === 'FR' ? 'Alignement Lean et FPO' : 'OPS & Lean Alignment'}
            </button>
            <span>•</span>
            <span>
              Federated Access Model • Zero Data Duplication
            </span>
            {accessibilityGuide && (
              <a
                href={accessibilityGuide.url}
                lang={language === 'FR' ? 'fr' : undefined}
                className="font-semibold text-sky-800 underline underline-offset-2 hover:text-sky-950"
              >
                {language === 'FR' ? 'Guide sur l’accessibilité' : 'AODA Accessibility Guide'}
              </a>
            )}
          </div>
        </div>
      </footer>

      <FloatingCopilot
        currentPersona={currentPersona}
        allDocuments={workspace.documents}
        people={employeePeople}
        teams={TEAMS}
        manager={PERSONAS.manager}
        onOpenFlagModal={setFlagModalSource}
        language={language}
      />

      {/* Kaizen Flag Modal */}
      {flagModalSource && (
        <KaizenFlagModal
          source={flagModalSource}
          onClose={() => setFlagModalSource(null)}
          onSubmitSuccess={(issueData) => {
            if (issueData) {
              workspace.addKaizenIssue({ ...issueData, reportedBy: currentPersona.name });
            }
            showToast('Feedback logged in branch Kaizen queue & sent to owner!');
          }}
        />
      )}

      {showLeanModal && (
        <LeanImpactModal onClose={() => setShowLeanModal(false)} />
      )}
    </div>
  );
}
