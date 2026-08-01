import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

interface ToastNotificationProps {
  message: string | null;
  type?: 'success' | 'info' | 'error';
  onDismiss: () => void;
}

export default function ToastNotification({
  message,
  type = 'success',
  onDismiss,
}: ToastNotificationProps) {
  if (!message) return null;

  return (
    <div className="fixed top-6 right-6 z-50 animate-fade-in max-w-md w-full sm:w-auto">
      <div
        className={`flex items-center justify-between space-x-3 px-4 py-3.5 rounded-2xl shadow-2xl border backdrop-blur-md transition-all ${
          type === 'error'
            ? 'bg-rose-950/90 text-rose-100 border-rose-600/80 shadow-rose-900/30'
            : type === 'info'
            ? 'bg-sky-950/90 text-sky-100 border-sky-600/80 shadow-sky-900/30'
            : 'bg-slate-900/90 dark:bg-white/95 text-white dark:text-slate-900 border-slate-700/60 dark:border-slate-200 shadow-slate-950/20'
        }`}
      >
        <div className="flex items-center space-x-3">
          {type === 'error' ? (
            <div className="w-8 h-8 rounded-xl bg-rose-500/20 flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-5 h-5 text-rose-400" />
            </div>
          ) : type === 'info' ? (
            <div className="w-8 h-8 rounded-xl bg-sky-500/20 flex items-center justify-center flex-shrink-0">
              <Info className="w-5 h-5 text-sky-400" />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 dark:bg-emerald-500/30 flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 dark:text-emerald-600" />
            </div>
          )}
          <span className="text-xs font-bold leading-snug">{message}</span>
        </div>

        <button
          onClick={onDismiss}
          className="p-1 rounded-lg opacity-70 hover:opacity-100 transition-opacity"
          title="Dismiss notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
