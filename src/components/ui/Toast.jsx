import React from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useAutomation } from '../../context/AutomationContext';

export default function Toast() {
  const { toast } = useAutomation();

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-4 left-4 right-4 sm:left-auto sm:bottom-6 sm:right-6 z-50 sm:max-w-md px-4 py-3 rounded-xl shadow-xl border flex items-center gap-3 text-sm font-semibold transition-all ${
        toast.type === 'error'
          ? 'bg-red-700 text-white border-red-500'
          : toast.type === 'warning'
          ? 'bg-amber-50 text-amber-900 border-amber-300'
          : 'bg-[#26352E] text-white border-white/10'
      }`}
    >
      {toast.type === 'error' ? (
        <AlertTriangle className="w-4 h-4 text-red-200 shrink-0" />
      ) : (
        <CheckCircle2 className="w-4 h-4 text-[#A6D9A1] shrink-0" />
      )}
      <span>{toast.message}</span>
    </div>
  );
}
