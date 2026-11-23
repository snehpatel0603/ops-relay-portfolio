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
  Copy
} from 'lucide-react';
import { queryKnowledgeEngine } from '../utils/aiKnowledgeEngine';

export default function AssistantChat({ currentPersona, sharedDocuments = [], initialQuery = '', onOpenFlagModal }) {
  const welcome = {
    id: 'welcome',
    sender: 'assistant',
    text: `Hello ${currentPersona.name.split(' ')[0]}! Ask a question or choose a topic to find a document in your library.`,
    isWelcome: true
  };
  const [messages, setMessages] = useState(() => {
    const query = initialQuery.trim();
    if (!query) return [welcome];
    const result = queryKnowledgeEngine(query, currentPersona, sharedDocuments);
    return [
      welcome,
      { id: 'initial-question', sender: 'user', text: query },
      { id: 'initial-answer', sender: 'assistant', text: result.answer, citations: result.citations }
    ];
  });
  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const messagesEndRef = useRef(null);
  const replyTimer = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => () => clearTimeout(replyTimer.current), []);

  const recentTopics = sharedDocuments.slice(0, 6);
  const sourceSystems = [...new Set(sharedDocuments.map(document => document.system).filter(Boolean))];

  const handleSendMessage = (queryText) => {
    const textToSend = (queryText || inputQuery).trim();
    if (!textToSend || isTyping) return;

    const messageId = Date.now();
    setMessages(previous => [...previous, { id: `user-${messageId}`, sender: 'user', text: textToSend }]);
    setInputQuery('');
    setIsTyping(true);

    replyTimer.current = setTimeout(() => {
      const response = queryKnowledgeEngine(textToSend, currentPersona, sharedDocuments);
      setMessages(previous => [...previous, {
        id: `assistant-${messageId}`,
        sender: 'assistant',
        text: response.answer,
        citations: response.citations
      }]);
      setIsTyping(false);
    }, 350);
  };

  const handleNewChat = () => {
    clearTimeout(replyTimer.current);
    setMessages([welcome]);
    setInputQuery('');
    setIsTyping(false);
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
          </button>

          {/* Suggested Knowledge Topics */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 block">
              Knowledge Topics
            </span>

            <div className="space-y-1 max-h-[calc(100vh-320px)] overflow-y-auto pr-1">
              {recentTopics.map(topic => (
                <button
                  key={topic.id}
                  onClick={() => handleSendMessage(`Where can I find ${topic.title}?`)}
                  disabled={isTyping}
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
          {sourceSystems.length > 0 && (
            <div className="space-y-1 rounded-xl border border-slate-800 bg-slate-900/80 p-2.5 text-[11px] text-slate-300">
              <p className="font-semibold">Document Sources</p>
              <p className="text-slate-400">{sourceSystems.join(' · ')}</p>
            </div>
          )}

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
      <section aria-label="OPS RELAY Copilot" className="flex-1 flex flex-col justify-between bg-white overflow-hidden">
        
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
                  Team Document Search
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
                          Matching documents ({msg.citations.length})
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
                                {[cite.owner, cite.reviewed && `Reviewed ${cite.reviewed}`].filter(Boolean).join(' · ')}
                              </p>
                            </div>
                            <a
                              href={cite.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 bg-sky-50 text-sky-700 hover:bg-sky-100 font-semibold rounded-lg text-xs shrink-0 transition-colors border border-sky-200"
                            >
                              <span>Open document</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        ))}
                      </div>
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
                        onClick={() => onOpenFlagModal(msg.citations?.[0] || { title: 'Copilot feedback', system: 'OPS Relay' })}
                        className="hover:text-amber-600 flex items-center gap-1 transition-colors"
                        title="Report missing or outdated guidance"
                      >
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>Flag an issue</span>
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
                  <span className="text-[11px] text-slate-500 ml-1">Searching documents…</span>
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
                placeholder="Ask about a document or onboarding task"
                aria-label="Question for OPS RELAY"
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

          </div>
        </div>

      </section>

    </div>
  );
}
