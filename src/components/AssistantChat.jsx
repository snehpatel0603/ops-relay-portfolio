import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  ExternalLink, 
  AlertTriangle, 
  RotateCcw, 
  BookOpen, 
  Plus, 
  MessageSquare, 
  Check, 
  Copy, 
  Mail, 
  Layers, 
  Search,
  Code2,
  Scale,
  ShieldCheck,
  ChevronRight,
  User
} from 'lucide-react';
import { queryKnowledgeEngine } from '../utils/aiKnowledgeEngine';

export default function AssistantChat({ currentPersona, onOpenFlagModal, highContrast }) {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `Hello ${currentPersona.name.split(' ')[0]}! I am the **OPS RELAY Assistant**.\n\nI provide **direct, verified answers** grounded in official Ontario Public Service directives, SharePoint libraries, and branch technical wikis.\n\nEvery answer includes verifiable citations to official government documents. Ask me a question below or pick a topic to get started:`,
      isWelcome: true
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Topic history / suggested threads
  const recentTopics = [
    { title: 'Procurement Under $50K Rules', query: 'What is the procurement approval process for software under $50K, and where is the latest SOW form?' },
    { title: 'Azure Tagging & Landing Zones', query: 'Where are our mandatory Azure cloud tagging standards and repo clone link?' },
    { title: 'Minister Briefing Note (MBN) Standards', query: 'What are the official formatting, font, and page limits for a Minister Briefing Note?' },
    { title: 'Cyber Security TRA Checklist', query: 'Where do I submit a Threat Risk Assessment (TRA) before production launch?' },
    { title: 'Travel & Meal Per-Diem Rates', query: 'What are the current daily meal allowance per-diem rates under the travel directive?' },
    { title: 'Sole-Source Exemption (> $150K)', query: 'Can this assistant approve an urgent sole-source vendor contract for $160K?' }
  ];

  const handleSendMessage = (queryText) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim() || isTyping) return;

    const userMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend
    };

    setMessages(prev => [...prev, userMessage]);
    setInputQuery('');
    setIsTyping(true);

    // Simulate smart AI response generation
    setTimeout(() => {
      const responseData = queryKnowledgeEngine(textToSend, currentPersona);
      
      const assistantMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: responseData.answer,
        citations: responseData.citations,
        escalation: responseData.escalation
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 650);
  };

  const handleNewChat = () => {
    setMessages([
      {
        id: 'welcome',
        sender: 'assistant',
        text: `New conversation started. Ask me any question regarding OPS procurement, cloud architecture, briefing notes, or travel directives:`,
        isWelcome: true
      }
    ]);
  };

  const handleCopyText = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex h-[calc(100vh-125px)] bg-slate-50 text-slate-800">
      
      {/* 1. CHATGPT-STYLE SIDEBAR */}
      <aside className="w-72 bg-[#001E2B] text-slate-300 hidden md:flex flex-col justify-between border-r border-slate-800 p-3.5">
        <div className="space-y-4">
          
          {/* New Chat Button */}
          <button
            onClick={handleNewChat}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-white text-xs font-semibold transition-all shadow-sm group"
          >
            <span className="flex items-center gap-2">
              <Plus className="w-4 h-4 text-sky-400 group-hover:rotate-90 transition-transform" />
              <span>New Conversation</span>
            </span>
            <span className="text-[10px] bg-slate-700 px-1.5 py-0.5 rounded text-slate-400">Ctrl K</span>
          </button>

          {/* Suggested Knowledge Topics */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 block">
              Knowledge Topics
            </span>

            <div className="space-y-1 max-h-[calc(100vh-320px)] overflow-y-auto pr-1">
              {recentTopics.map((topic, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(topic.query)}
                  className="w-full text-left px-2.5 py-2 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-slate-800/90 transition-colors flex items-center gap-2 group"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-400 shrink-0" />
                  <span className="truncate">{topic.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Footer: Connected Repositories & Status */}
        <div className="pt-3 border-t border-slate-800 space-y-2.5">
          <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 text-[11px] space-y-1.5">
            <div className="flex items-center justify-between text-slate-400 font-semibold">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Active Enterprise Index</span>
              </span>
              <span className="text-emerald-400 font-bold">4 Live</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-tight">
              SharePoint • InsideOPS • Azure DevOps • Confluence
            </p>
          </div>

          <div className="flex items-center space-x-2.5 px-1 text-xs">
            <div className="w-7 h-7 rounded-full bg-sky-600 text-white font-bold flex items-center justify-center text-[11px]">
              {currentPersona.avatar}
            </div>
            <div className="truncate">
              <p className="font-semibold text-white truncate text-xs">{currentPersona.name}</p>
              <p className="text-[10px] text-slate-400 truncate">{currentPersona.role}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. MAIN CHAT AREA */}
      <main className="flex-1 flex flex-col justify-between bg-white overflow-hidden">
        
        {/* Chat Header Bar */}
        <div className="h-14 border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between bg-white z-10 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-[#002A3A] text-white flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-sky-400" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-slate-900 text-sm">OPS RELAY Copilot</h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                  Grounded • Official Sources Only
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                Ontario Public Service • Ministry of Public and Business Service Delivery and Procurement
              </p>
            </div>
          </div>

          <button
            onClick={handleNewChat}
            className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>

        {/* Message Stream */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 space-y-6">
          <div className="max-w-3xl mx-auto space-y-6">
            
            {messages.map((msg) => (
              <div 
                key={msg.id}
                className={`flex gap-3 sm:gap-4 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {/* Assistant Avatar */}
                {msg.sender === 'assistant' && (
                  <div className="w-8 h-8 rounded-xl bg-[#002A3A] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    <Sparkles className="w-4 h-4 text-sky-400" />
                  </div>
                )}

                {/* Message Content Bubble */}
                <div className={`rounded-2xl p-4 text-xs leading-relaxed max-w-2xl ${
                  msg.sender === 'user'
                    ? 'bg-[#002A3A] text-white rounded-tr-xs font-medium'
                    : 'bg-slate-50 border border-slate-200/90 text-slate-800 rounded-tl-xs shadow-xs'
                }`}>
                  {/* Text Body */}
                  <div className="space-y-2.5 whitespace-pre-line text-xs sm:text-[13px] leading-relaxed">
                    {msg.text}
                  </div>

                  {/* Grounded Citation Cards */}
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="mt-4 pt-3.5 border-t border-slate-200/80 space-y-2">
                      <div className="flex items-center justify-between text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                        <span className="flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-sky-700" />
                          Authoritative Sources Cited ({msg.citations.length})
                        </span>
                        <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                          Direct Document Link
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        {msg.citations.map((cite, i) => (
                          <div 
                            key={i}
                            className="bg-white p-2.5 rounded-xl border border-slate-200 hover:border-sky-300 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                          >
                            <div>
                              <p className="font-bold text-slate-900 text-xs">{cite.title}</p>
                              <p className="text-slate-500 text-[11px] mt-0.5">
                                Branch: <strong className="text-slate-700">{cite.owner}</strong> • Reviewed: {cite.reviewed}
                              </p>
                            </div>
                            <a
                              href={cite.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 bg-sky-50 text-sky-700 hover:bg-sky-100 font-semibold rounded-lg text-xs shrink-0 transition-colors border border-sky-200"
                            >
                              <span>Open Official Source</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Escalation Notification */}
                  {msg.escalation && (
                    <div className="mt-3.5 p-3 bg-amber-50 rounded-xl border border-amber-300 text-amber-900 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4 text-amber-700 shrink-0" />
                        <span>Official Directorate Mailbox: <strong>{msg.escalation}</strong></span>
                      </div>
                      <a 
                        href={`mailto:${msg.escalation}`}
                        className="px-3 py-1 bg-amber-700 hover:bg-amber-800 text-white rounded-lg text-[11px] font-bold text-center"
                      >
                        Email Directorate
                      </a>
                    </div>
                  )}

                  {/* Message Action Footer */}
                  {msg.sender === 'assistant' && !msg.isWelcome && (
                    <div className="mt-3 pt-2.5 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-400">
                      <button
                        onClick={() => handleCopyText(msg.text, msg.id)}
                        className="hover:text-slate-700 flex items-center gap-1 transition-colors"
                      >
                        {copiedId === msg.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedId === msg.id ? 'Copied to clipboard' : 'Copy answer'}</span>
                      </button>

                      <button
                        onClick={() => onOpenFlagModal({ title: 'AI Answer Verification', system: 'OPS Knowledge Hub' })}
                        className="hover:text-amber-600 flex items-center gap-1 transition-colors"
                        title="Flag outdated or ambiguous instruction (Continuous Improvement)"
                      >
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>Flag Outdated</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* User Avatar */}
                {msg.sender === 'user' && (
                  <div className="w-8 h-8 rounded-xl bg-slate-800 text-white flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                    {currentPersona.avatar}
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex gap-3 items-center text-xs text-slate-500">
                <div className="w-8 h-8 rounded-xl bg-[#002A3A] text-white flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-sky-400 animate-spin" />
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-600 animate-bounce"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-600 animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-600 animate-bounce [animation-delay:0.4s]"></span>
                  <span className="text-[11px] text-slate-500 ml-1">Searching SharePoint & corporate directives...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* 3. CHATGPT-STYLE FLOATING BOTTOM INPUT */}
        <div className="p-4 sm:p-5 bg-white border-t border-slate-100 shrink-0">
          <div className="max-w-3xl mx-auto space-y-2">
            
            {/* Input Capsule */}
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
              className="relative flex items-center bg-slate-50 border border-slate-300 focus-within:border-sky-600 focus-within:ring-2 focus-within:ring-sky-100 rounded-2xl p-1.5 transition-all shadow-xs"
            >
              <textarea
                rows={1}
                placeholder="Ask about procurement rules, Azure standards, briefing templates, travel claims..."
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                disabled={isTyping}
                className="flex-1 bg-transparent px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none resize-none max-h-24"
              />

              <button
                type="submit"
                disabled={!inputQuery.trim() || isTyping}
                className="p-2.5 rounded-xl bg-[#002A3A] hover:bg-slate-800 disabled:opacity-30 text-white font-bold transition-all shrink-0 shadow-sm"
                title="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            <p className="text-[11px] text-center text-slate-400">
              OPS RELAY provides grounded responses linking directly to verified Ontario Public Service directives and documents.
            </p>
          </div>
        </div>

      </main>

    </div>
  );
}
