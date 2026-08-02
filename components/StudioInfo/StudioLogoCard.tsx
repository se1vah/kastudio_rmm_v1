'use client';

import React, { useRef } from 'react';
import { Camera, Image as ImageIcon, UploadCloud, RotateCcw } from 'lucide-react';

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
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4">
      <div className="flex items-center space-x-2.5">
        <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
          <ImageIcon className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Studio Logo Upload
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Upload custom logo file.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
        {/* Left Side: Logo Preview Card */}
        <div className="md:col-span-4 bg-slate-50/60 dark:bg-slate-800/30 border border-slate-200/80 dark:border-slate-800 p-5 rounded-2xl flex flex-col items-center justify-center text-center space-y-3">
          <span className="text-[10px] font-extrabold tracking-wider uppercase text-slate-400">
            LOGO PREVIEW
          </span>

          <div className="w-20 h-20 rounded-2xl border border-indigo-200 dark:border-indigo-800/60 bg-white dark:bg-slate-900 flex items-center justify-center shadow-sm overflow-hidden relative">
            {logoPreview ? (
              <img src={logoPreview} alt="Studio Logo" className="w-full h-full object-cover" />
            ) : (
              <div className="p-3 bg-indigo-50 dark:bg-indigo-950 rounded-xl text-indigo-600 dark:text-indigo-400">
                <Camera className="w-8 h-8" />
              </div>
            )}
          </div>

          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
            {logoPreview ? 'Custom Logo Active' : 'Default Logo Active'}
          </span>

          {logoPreview && (
            <button
              type="button"
              onClick={onResetLogo}
              className="flex items-center space-x-1.5 px-3 py-1 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 hover:bg-rose-100 font-bold text-[11px] transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Logo</span>
            </button>
          )}
        </div>

        {/* Right Side: Upload Drag and Drop Area */}
        <div
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className="md:col-span-8 border-2 border-dashed border-indigo-300/80 dark:border-indigo-800/80 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer bg-slate-50/40 dark:bg-slate-800/20 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/30 transition-all group"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => onFileSelect(e.target.files ? e.target.files[0] : null)}
            className="hidden"
          />

          <div className="p-3.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform mb-2">
            <UploadCloud className="w-6 h-6" />
          </div>

          <p className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
            Click to select logo file to upload to server
          </p>
          <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
            Supports PNG, JPG, WebP or SVG format. Saved directly to server filesystem.
          </p>
        </div>
      </div>
    </div>
  );
}
