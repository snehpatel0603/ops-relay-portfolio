import { useEffect, useId, useRef, useState } from 'react';
import { ArrowUp, Bird, BookOpen, Check, Copy, ExternalLink, Flag, Lock, Minus, RotateCcw } from 'lucide-react';
import { canAccessDocument, getSuggestedQuestions, queryKnowledgeEngine } from '../utils/aiKnowledgeEngine';

export default function FloatingCopilot({
  currentPersona,
  allDocuments = [],
  people = [],
  teams = [],
  manager,
  onOpenFlagModal,
  highContrast
}) {
  const isManager = currentPersona.personaType === 'management';
  const sharedDocuments = allDocuments.filter(document => canAccessDocument(document, currentPersona));
  const context = { people, teams, manager };
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [copyStatus, setCopyStatus] = useState(null);
  const [chatOwnerId, setChatOwnerId] = useState(currentPersona.id);
  const launcherRef = useRef(null);
  const panelRef = useRef(null);
  const transcriptRef = useRef(null);
  const inputRef = useRef(null);
  const nextMessageId = useRef(1);
  const panelId = useId();
  const titleId = useId();

  // A chat belongs to one person. Switching to another user wipes it so nothing carries over.
  if (chatOwnerId !== currentPersona.id) {
    setChatOwnerId(currentPersona.id);
    setMessages([]);
    setInput('');
    setCopyStatus(null);
  }

  const suggestions = getSuggestedQuestions(currentPersona, { allDocuments, people, teams })
    .map(question => ({ id: question, text: question, question }));
  const focusRing = highContrast
    ? 'focus-visible:outline-yellow-300'
    : 'focus-visible:outline-sky-600';
  const focusClass = `focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${focusRing}`;
  const border = highContrast ? 'border-yellow-400' : 'border-slate-200';
  const mutedText = highContrast ? 'text-slate-200' : 'text-slate-600';

  useEffect(() => {
    if (open) panelRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const transcript = transcriptRef.current;
    if (open && transcript) transcript.scrollTop = transcript.scrollHeight;
  }, [messages, open]);

  function closeChat() {
    setOpen(false);
    launcherRef.current?.focus();
  }

  function resetChat() {
    setMessages([]);
    setInput('');
    setCopyStatus(null);
  }

  function ask(question) {
    const text = question.trim();
    if (!text) return;

    const id = nextMessageId.current++;
    const { answer, citations, restricted } = queryKnowledgeEngine(text, currentPersona, allDocuments, context);
    setMessages(previous => [...previous, { id, question: text, answer, citations, restricted: Boolean(restricted) }]);
    setInput('');
    setCopyStatus(null);
    inputRef.current?.focus();
  }

  async function copyAnswer(id, text) {
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus({ id, message: 'Copied' });
    } catch {
      setCopyStatus({ id, message: 'Copy unavailable' });
    }
  }

  return (
    <>
      <button
        ref={launcherRef}
        type="button"
        aria-controls={open ? panelId : undefined}
        aria-expanded={open}
        onClick={open ? closeChat : () => setOpen(true)}
        className={`fixed right-4 z-40 flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-4 text-sm font-semibold shadow-lg transition-colors sm:right-6 ${focusClass} ${highContrast ? 'border-yellow-300 bg-black text-yellow-200 hover:bg-zinc-800' : 'border-sky-800 bg-[#002A3A] text-white hover:bg-[#00445C]'}`}
        style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom))' }}
      >
        <span className={`flex h-9 w-9 items-center justify-center rounded-full ${highContrast ? 'bg-yellow-300 text-black' : 'bg-sky-100 text-[#002A3A]'}`} aria-hidden="true">
          <Bird className="h-5 w-5" />
        </span>
        Ask OPS Relay
      </button>

      {open && (
        <section
          ref={panelRef}
          tabIndex={-1}
          id={panelId}
          role="dialog"
          aria-labelledby={titleId}
          onKeyDown={event => {
            if (event.key === 'Escape') closeChat();
          }}
          className={`fixed inset-x-4 z-40 grid h-[34rem] grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden rounded-2xl border shadow-2xl outline-none sm:left-auto sm:right-6 sm:w-[26rem] ${border} ${highContrast ? 'bg-black text-white' : 'bg-white text-slate-900'}`}
          style={{
            bottom: 'calc(5rem + env(safe-area-inset-bottom))',
            maxHeight: 'calc(100dvh - 6rem - env(safe-area-inset-bottom))'
          }}
        >
          <header className={`flex items-center gap-3 border-b px-4 py-3 text-white ${highContrast ? 'border-yellow-400 bg-black' : 'border-sky-950 bg-[#002A3A]'}`}>
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${highContrast ? 'bg-yellow-300 text-black' : 'bg-sky-100 text-[#002A3A]'}`} aria-hidden="true">
              <Bird className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 id={titleId} className="text-sm font-bold">OPS Relay Copilot</h2>
              <p className="flex items-center gap-1 text-xs text-slate-200">
                <Lock className="h-3 w-3" aria-hidden="true" />
                {isManager ? 'Manager access: all employees and documents' : 'Your data and your team’s documents only'}
              </p>
            </div>
            <div className="flex gap-1">
              <button type="button" onClick={resetChat} aria-label="Reset chat" title="Reset chat" className="rounded-lg p-2 text-slate-100 hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button type="button" onClick={closeChat} aria-label="Minimize chat panel" title="Minimize chat panel" className="rounded-lg p-2 text-slate-100 hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
                <Minus className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </header>

          <div ref={transcriptRef} className={`space-y-4 overflow-y-auto overscroll-contain p-4 ${highContrast ? 'bg-black' : 'bg-slate-50'}`}>
            {messages.length === 0 ? (
              <div className="space-y-4">
                <p className={`rounded-xl border p-3 text-sm leading-relaxed ${border} ${highContrast ? 'bg-zinc-950' : 'bg-white'}`}>
                  Hi, {currentPersona.name.split(' ')[0]}. {isManager
                    ? 'You can ask about any employee’s onboarding, team access, or any document.'
                    : 'Ask me about your onboarding or the documents shared with you. I can’t share other employees’ information.'}
                  {!sharedDocuments.length && <span className={`mt-1 block ${mutedText}`}>There are no documents in your library yet.</span>}
                </p>
                <p className={`text-xs font-semibold uppercase tracking-wide ${mutedText}`}>Popular questions</p>
                <ul className="flex flex-wrap gap-2" aria-label="Suggested questions">
                  {suggestions.map(suggestion => (
                    <li key={suggestion.id}>
                      <button type="button" onClick={() => ask(suggestion.question)} className={`rounded-full border px-3 py-1.5 text-left text-xs font-medium transition-colors ${focusClass} ${highContrast ? 'border-yellow-300 text-yellow-200 hover:bg-zinc-800' : 'border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100'}`}>
                        {suggestion.text}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div role="log" aria-label="Conversation" className="space-y-4">
              {messages.map(message => (
                <div key={message.id} className="space-y-2.5">
                  <p className={`ml-auto w-fit max-w-[90%] whitespace-pre-line break-words rounded-2xl rounded-tr-sm px-3 py-2 text-sm ${highContrast ? 'bg-yellow-300 text-black' : 'bg-[#002A3A] text-white'}`}>
                    <span className="sr-only">You said </span>{message.question}
                  </p>
                  <div className={`rounded-2xl rounded-tl-sm border p-3 text-sm ${message.restricted ? (highContrast ? 'border-yellow-300 bg-zinc-950' : 'border-amber-300 bg-amber-50') : `${border} ${highContrast ? 'bg-zinc-950' : 'bg-white'}`}`}>
                    {message.restricted && (
                      <p className="mb-1 flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-amber-800">
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" /> Access restricted
                      </p>
                    )}
                    <p className="whitespace-pre-line break-words leading-relaxed">
                      <span className="sr-only">OPS Relay said </span>{message.answer}
                    </p>

                    {message.citations.length > 0 && (
                      <ul aria-label="Matching documents" className="mt-3 space-y-2">
                        {message.citations.map(citation => (
                          <li key={citation.id}>
                            <a
                              href={citation.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`flex min-w-0 items-start gap-2 rounded-lg border p-2 text-xs font-semibold ${focusClass} ${highContrast ? 'border-yellow-300 text-yellow-200 hover:bg-zinc-800' : 'border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100'}`}
                            >
                              <BookOpen className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                              <span className="min-w-0 flex-1 break-words">
                                {citation.title}
                                {citation.system && <span className={`block font-normal ${mutedText}`}>{citation.system}</span>}
                              </span>
                              <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className={`mt-3 flex flex-wrap gap-x-3 gap-y-2 border-t pt-2 text-xs ${border} ${mutedText}`}>
                      <button type="button" onClick={() => copyAnswer(message.id, message.answer)} className={`flex items-center gap-1 rounded-sm hover:underline ${focusClass}`}>
                        {copyStatus?.id === message.id && copyStatus.message === 'Copied' ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                        <span aria-live="polite">{copyStatus?.id === message.id ? copyStatus.message : 'Copy answer'}</span>
                      </button>
                      {onOpenFlagModal && (
                        <button type="button" onClick={() => onOpenFlagModal(message.citations[0] ?? { title: 'OPS Relay feedback', system: 'OPS Relay' })} className={`flex items-center gap-1 rounded-sm hover:underline ${focusClass}`}>
                          <Flag className="h-3.5 w-3.5" aria-hidden="true" /> Flag an issue
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {messages.length > 0 && (
              <details className={`rounded-xl border p-2 text-xs ${border}`}>
                <summary className={`cursor-pointer font-semibold ${focusClass}`}>More questions to try</summary>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {suggestions.map(suggestion => (
                    <li key={suggestion.id}>
                      <button type="button" onClick={() => ask(suggestion.question)} className={`rounded-full border px-3 py-1.5 text-left font-medium ${focusClass} ${highContrast ? 'border-yellow-300 text-yellow-200 hover:bg-zinc-800' : 'border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100'}`}>
                        {suggestion.text}
                      </button>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </div>

          <form
            onSubmit={event => {
              event.preventDefault();
              ask(input);
            }}
            className={`flex items-center gap-2 border-t p-3 ${border}`}
          >
            <input
              ref={inputRef}
              aria-label="Message for OPS Relay"
              type="text"
              value={input}
              onChange={event => setInput(event.target.value)}
              placeholder="Ask a question…"
              className={`min-w-0 flex-1 rounded-xl border px-3 py-2 text-base sm:text-sm ${border} ${focusClass} ${highContrast ? 'bg-zinc-950 text-white placeholder:text-slate-300' : 'bg-white text-slate-900 placeholder:text-slate-500'}`}
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled={!input.trim()}
              className={`rounded-xl p-2.5 transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${focusClass} ${highContrast ? 'bg-yellow-300 text-black hover:bg-yellow-200' : 'bg-[#002A3A] text-white hover:bg-[#00445C]'}`}
            >
              <ArrowUp className="h-5 w-5" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
