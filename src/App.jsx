import React, { useState } from 'react';
import Header from './components/Header';
import EmployeeDashboard from './components/EmployeeDashboard';
import ManagerDashboard from './components/ManagerDashboard';
import ManagerAnalytics from './components/ManagerAnalytics';
import AssistantChat from './components/AssistantChat';
import KaizenFlagModal from './components/KaizenFlagModal';
import { PERSONAS, FEDERATED_SOURCES, TASKS, TEAM_MEMBERS } from './data/mockData';
import { ShieldCheck, Sparkles } from 'lucide-react';

export default function App() {
  const [currentPersona, setCurrentPersona] = useState(PERSONAS.alex);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [highContrast, setHighContrast] = useState(false);
  const [language, setLanguage] = useState('EN');
  const [flagModalSource, setFlagModalSource] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [documents, setDocuments] = useState(FEDERATED_SOURCES);
const [tasks, setTasks] = useState(TASKS);
const [employees, setEmployees] = useState(TEAM_MEMBERS);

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
        <div className="fixed bottom-6 right-6 z-50 bg-[#002A3A] text-white px-4 py-2.5 rounded-xl shadow-xl border border-sky-400 text-xs font-semibold flex items-center space-x-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main App Header with Demo Switcher */}
      <Header
        currentPersona={currentPersona}
        setCurrentPersona={setCurrentPersona}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        highContrast={highContrast}
        setHighContrast={setHighContrast}
        language={language}
        setLanguage={setLanguage}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'chat' ? (
          <AssistantChat 
            currentPersona={currentPersona}
            documents={documents} 
            tasks={tasks} 
            employees={employees}
            onOpenFlagModal={(source) => setFlagModalSource(source)}
            highContrast={highContrast}
          />
        ) : activeTab === 'analytics' && currentPersona.id === 'marcus' ? (
          <ManagerAnalytics />
        ) : currentPersona.id === 'marcus' ? (
          <ManagerDashboard
            persona={currentPersona}
            documents={documents} setDocuments={setDocuments} employees={employees} setEmployees={setEmployees} tasks={tasks} setTasks={setTasks}
          />
        ) : (
          <EmployeeDashboard
            persona={currentPersona}
            documents={documents} tasks={tasks}
            onOpenFlagModal={(source) => setFlagModalSource(source)}
            onAskQuestion={() => setActiveTab('chat')}
            highContrast={highContrast}
            language={language}
          />
        )}
      </main>

      {/* Accessible Government Footer */}
      {activeTab !== 'chat' && (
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
      )}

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
