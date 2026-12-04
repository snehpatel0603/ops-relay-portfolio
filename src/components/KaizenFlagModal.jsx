import React, { useEffect, useId, useRef, useState } from 'react';
import { AlertTriangle, X, CheckCircle, ShieldCheck } from 'lucide-react';

export default function KaizenFlagModal({ source, onClose, onSubmitSuccess }) {
  const [feedbackType, setFeedbackType] = useState('Outdated Content');
  const [comments, setComments] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const dialogRef = useRef(null);
  const headingId = useId();
  const commentsId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    const trigger = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      trigger?.focus();
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      onSubmitSuccess({
        title: `${feedbackType}: ${source?.title || 'Team document'}`,
        source: source?.title || 'Team document',
        details: comments,
        mudaType: feedbackType,
      });
      onClose();
    }, 900);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={headingId}
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
      className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-800 shadow-2xl backdrop:bg-slate-900/60"
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
        <h3 id={headingId} className="flex items-center space-x-2 text-sm font-bold text-amber-800">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          <span>Continuous Improvement (Kaizen) Flag</span>
        </h3>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close feedback form"
          className="rounded-lg p-1 text-slate-600 hover:bg-slate-100 hover:text-slate-800"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {isSubmitted ? (
        <div role="status" className="py-8 text-center space-y-2">
          <CheckCircle className="w-12 h-12 text-emerald-700 mx-auto" aria-hidden="true" />
          <h4 className="text-base font-bold text-slate-900">Feedback Dispatched to Content Owner!</h4>
          <p className="text-xs text-slate-500">
            Logged in the branch Kaizen Queue. Preventing knowledge defects across OPS.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="text-[10px] text-slate-600 font-bold uppercase tracking-wider block">Target Resource</span>
            <p className="font-bold text-slate-900 mt-0.5">{source?.title || 'Team document'}</p>
            <p className="text-slate-500 text-[11px]">System: {source?.system || 'OPS Knowledge Network'}</p>
          </div>

          <fieldset>
            <legend className="block font-semibold text-slate-700 mb-1">Issue Category (Muda / Waste)</legend>
            <div className="grid grid-cols-2 gap-2">
              {['Outdated Content', 'Broken Deep Link', 'Ambiguous Instruction', 'Missing Template'].map(type => (
                <button
                  key={type}
                  type="button"
                  aria-pressed={feedbackType === type}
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
          </fieldset>

          <div>
            <label htmlFor={commentsId} className="block font-semibold text-slate-700 mb-1">Description of the Discrepancy</label>
            <textarea
              id={commentsId}
              rows={3}
              required
              placeholder="Describe the issue, such as a setup step that no longer works."
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-500 rounded-lg text-slate-800"
            />
          </div>

          <div className="flex items-center space-x-2 text-[11px] text-slate-600">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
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
              className="px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded-lg font-semibold shadow-sm transition-colors"
            >
              Submit Kaizen Flag
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
