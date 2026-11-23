import React, { useState } from 'react';
import { AlertTriangle, X, CheckCircle, ShieldCheck } from 'lucide-react';

export default function KaizenFlagModal({ source, onClose, onSubmitSuccess }) {
  const [feedbackType, setFeedbackType] = useState('Outdated Content');
  const [comments, setComments] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      onSubmitSuccess();
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-6 shadow-2xl animate-scaleIn text-slate-800">
        
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
          <div className="flex items-center space-x-2 text-amber-600 font-bold text-sm">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            <span>Continuous Improvement (Kaizen) Flag</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isSubmitted ? (
          <div className="py-8 text-center space-y-2">
            <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
            <h4 className="text-base font-bold text-slate-900">Feedback Dispatched to Content Owner!</h4>
            <p className="text-xs text-slate-500">
              Logged in the branch Kaizen Queue. Preventing knowledge defects across OPS.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Target Resource</span>
              <p className="font-bold text-slate-900 mt-0.5">{source?.title || 'Authoritative Directive'}</p>
              <p className="text-slate-500 text-[11px]">System: {source?.system || 'OPS Knowledge Network'}</p>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Issue Category (Muda / Waste)</label>
              <div className="grid grid-cols-2 gap-2">
                {['Outdated Content', 'Broken Deep Link', 'Ambiguous Instruction', 'Missing Template'].map(type => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFeedbackType(type)}
                    className={`py-2 px-3 rounded-lg border text-left transition-colors font-medium ${
                      feedbackType === type
                        ? 'bg-amber-50 border-amber-400 text-amber-900 font-bold'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Description of the Discrepancy</label>
              <textarea
                rows={3}
                required
                placeholder="Explain what is outdated or conflicting (e.g. 'The threshold in section 3 mentions $25K but the 2026 update raised it to $50K')..."
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="flex items-center space-x-2 text-[11px] text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Sent directly to the Accountable Branch Lead without exposing user personal data (FIPPA).</span>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-lg font-semibold shadow-sm transition-colors"
              >
                Submit Kaizen Flag
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
