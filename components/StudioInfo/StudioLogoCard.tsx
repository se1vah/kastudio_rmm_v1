'use client';

import React from 'react';
import { Camera, Upload, RefreshCw } from 'lucide-react';

interface StudioLogoCardProps {
  logoPreview: string | null;
  onFileSelect: (file: File | null) => void;
  onResetLogo: () => void;
}

export default function StudioLogoCard({
  logoPreview,
  onFileSelect,
  onResetLogo,
}: StudioLogoCardProps) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-4">
      <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        Studio Branding Logo
      </h2>

      <div className="flex flex-col sm:flex-row items-center gap-5">
        <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center shadow-lg shadow-indigo-500/20 overflow-hidden border border-indigo-400/30 flex-shrink-0">
          {logoPreview ? (
            <img src={logoPreview} alt="Studio Logo" className="w-full h-full object-cover" />
          ) : (
            <Camera className="w-10 h-10" />
          )}
        </div>

        <div className="space-y-2 text-center sm:text-left flex-1">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Upload Custom Studio Logo
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
            Recommended size 500x500px (PNG, JPG, WEBP). This logo will appear on printed client invoices and dashboard header.
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
            <label className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-100 font-bold text-xs cursor-pointer transition-colors">
              <Upload className="w-3.5 h-3.5" />
              <span>Choose Image</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => onFileSelect(e.target.files ? e.target.files[0] : null)}
                className="hidden"
              />
            </label>

            {logoPreview && (
              <button
                type="button"
                onClick={onResetLogo}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-rose-100 dark:hover:bg-rose-950 hover:text-rose-600 font-semibold text-xs transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset Logo</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
