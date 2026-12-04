import React, { useEffect, useId, useRef } from 'react';
import { 
  Flame, 
  X, 
  FileCheck,
  TrendingUp 
} from 'lucide-react';

export default function LeanImpactModal({ onClose }) {
  const dialogRef = useRef(null);
  const headingId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    const trigger = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      trigger?.focus();
    };
  }, []);

  const wastes = [
    {
      muda: '1. Motion (Digital Friction)',
      problem: 'Switching across 5+ disconnected tools (SharePoint, Azure, Confluence, Intranet, Teams) just to assemble one procedure.',
      solution: 'Federated Single Pane: Unified lens querying authoritative MCP sources in real time.',
      savings: 'Saved: ~4.5 hrs / week per technical specialist'
    },
    {
      muda: '2. Waiting Waste',
      problem: 'New hires wait 2–3 weeks for colleagues to email links, repo URLs, and briefing templates.',
      solution: 'Just-in-Time Delivery: Role packs assigned via Entra ID available on Day 1.',
      savings: 'Onboarding velocity reduced from 21 days to 2 days'
    },
    {
      muda: '3. Defects & Rework',
      problem: 'Employees use outdated Word templates from their C-Drive; briefing notes and SOWs get rejected.',
      solution: 'Poka-Yoke (Mistake Proofing): OPS RELAY only indexes the single canonical version.',
      savings: 'Eliminates 85% of governance formatting rework'
    },
    {
      muda: '4. Non-Utilized Talent',
      problem: 'Senior engineers and policy leads spend 25% of their day answering routine "Where is X?" questions.',
      solution: 'Conversational Retrieval: AI answers grounded questions with verified citations.',
      savings: 'Recovers 6–8 hrs / week for high-value public service delivery'
    },
    {
      muda: '5. Inventory & Duplication',
      problem: 'Files copied into separate departmental portals, creating version drift and security exposure.',
      solution: 'Zero File Duplication: Data stays in original repositories; OPS RELAY federates access.',
      savings: '100% compliance with Ontario Records Management & FIPPA'
    }
  ];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={headingId}
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
      className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-800 shadow-2xl backdrop:bg-slate-900/60"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
            <Flame className="w-5 h-5 text-amber-700" aria-hidden="true" />
          </div>
          <div>
            <h3 id={headingId} className="text-base font-bold text-slate-900">
              Lean Value Stream & Waste Elimination (Muda)
            </h3>
            <p className="text-xs text-slate-500">
              How OPS RELAY applies Lean Thinking to Ontario Public Service knowledge work
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Lean analysis"
          className="rounded-lg p-1 text-slate-600 hover:bg-slate-100 hover:text-slate-800"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Executive Value Proposition Banner */}
      <div className="bg-gradient-to-r from-[#002A3A] to-[#004E6E] text-white p-4 rounded-xl mb-5 text-xs">
        <div className="flex items-center space-x-2 text-amber-300 font-bold uppercase tracking-wider text-[10px] mb-1">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Public Sector Efficiency & ROI</span>
        </div>
        <p className="text-sm font-semibold leading-relaxed">
          "Knowledge work in government shouldn't involve hunting for links. By eliminating digital waste, OPS RELAY returns public servants to their core mission: delivering modern services for Ontarians."
        </p>
      </div>

      {/* 5 Wastes Table / Cards */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
          Eliminating the 5 Wastes of Enterprise Knowledge Work:
        </h4>

        {wastes.map((w, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-sky-300 transition-all text-xs"
          >
            <div className="flex items-center justify-between font-bold text-slate-900 mb-1">
              <span className="text-sky-800">{w.muda}</span>
              <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[11px]">
                {w.savings}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2 text-slate-600">
              <div className="bg-rose-50/50 p-2 rounded-lg border border-rose-100">
                <span className="text-rose-700 font-bold text-[10px] uppercase block">The Waste / Defect:</span>
                <span className="text-[11px]">{w.problem}</span>
              </div>
              <div className="bg-emerald-50/50 p-2 rounded-lg border border-emerald-100">
                <span className="text-emerald-700 font-bold text-[10px] uppercase block">OPS RELAY Countermeasure:</span>
                <span className="text-[11px]">{w.solution}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Alignment with OPS People Plan */}
      <div className="mt-5 p-3.5 bg-slate-100 rounded-xl text-xs text-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center space-x-2">
          <FileCheck className="w-4 h-4 text-sky-700 shrink-0" />
          <span>Directly supports <strong>OPS People Plan (2023–2026)</strong> & Annual Report on Modern Working.</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-1.5 bg-[#002A3A] hover:bg-slate-800 text-white font-semibold rounded-lg text-xs self-end sm:self-auto shadow-xs"
        >
          Close Lean Analysis
        </button>
      </div>
    </dialog>
  );
}
