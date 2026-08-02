'use client';

import React from 'react';
import { StudioDetails } from '@/lib/types';
import { User, Phone, Mail, MapPin, Save, Frame, Percent, Clock } from 'lucide-react';

interface StudioDetailsFormProps {
  formData: Partial<StudioDetails>;
  onChange: (key: keyof StudioDetails, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  isSaving: boolean;
}

export default function StudioDetailsForm({
  formData,
  onChange,
  onSubmit,
  isSaving,
}: StudioDetailsFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {/* 2x2 Grid of Distinct Information Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Card 1: Studio & Leadership */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-4">
          <div className="flex items-center space-x-2.5 border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
              <User className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
              Studio & Leadership
            </h3>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-[10px] font-black uppercase text-slate-400 tracking-wider mb-1">
                STUDIO NAME
              </label>
              <input
                type="text"
                required
                value={formData.studio_name || ''}
                onChange={(e) => onChange('studio_name', e.target.value)}
                placeholder="e.g. KA STUDIO RAMESWARAM"
                className="w-full p-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 text-slate-900 dark:text-white font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase text-slate-400 tracking-wider mb-1">
                PROPRIETOR / MANAGER
              </label>
              <input
                type="text"
                required
                value={formData.owner_name || ''}
                onChange={(e) => onChange('owner_name', e.target.value)}
                placeholder="e.g. Lakshmanan"
                className="w-full p-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 text-slate-900 dark:text-white font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Card 2: Direct Contact */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-4">
          <div className="flex items-center space-x-2.5 border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
              <Phone className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
              Direct Contact
            </h3>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-[10px] font-black uppercase text-slate-400 tracking-wider mb-1">
                MOBILE HOTLINE
              </label>
              <input
                type="text"
                value={formData.mobile || ''}
                onChange={(e) => onChange('mobile', e.target.value)}
                placeholder="e.g. +91 76390 90300"
                className="w-full p-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 text-slate-900 dark:text-white font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Card 3: Official Email */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-4">
          <div className="flex items-center space-x-2.5 border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400">
              <Mail className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
              Official Email
            </h3>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-[10px] font-black uppercase text-slate-400 tracking-wider mb-1">
                BUSINESS CORRESPONDENCE EMAIL
              </label>
              <input
                type="email"
                value={formData.email || ''}
                onChange={(e) => onChange('email', e.target.value)}
                placeholder="e.g. kastudiosrmm@gmail.com"
                className="w-full p-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 text-slate-900 dark:text-white font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Card 4: Studio Location */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-4">
          <div className="flex items-center space-x-2.5 border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400">
              <MapPin className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
              Studio Location
            </h3>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-[10px] font-black uppercase text-slate-400 tracking-wider mb-1">
                FULL STUDIO ADDRESS
              </label>
              <input
                type="text"
                value={formData.address || ''}
                onChange={(e) => onChange('address', e.target.value)}
                placeholder="e.g. Thittakudi, Rameswaram, Tamilnadu - 623526"
                className="w-full p-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 text-slate-900 dark:text-white font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end pt-1">
        <button
          type="submit"
          disabled={isSaving}
          className="flex items-center space-x-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-black text-xs shadow-lg shadow-indigo-500/25 transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Saving Changes...' : 'Save Studio Details & Upload Logo'}</span>
        </button>
      </div>

      {/* Studio Services & Offerings Footer Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4 mt-6">
        <h3 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
          Studio Services & Offerings
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/30 border border-slate-200/60 dark:border-slate-800 space-y-2">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 w-max">
              <Frame className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">
              Glass & Wood Framing
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Custom sizes from 4x4 to 30x60 inches with synthetic glass protection.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/30 border border-slate-200/60 dark:border-slate-800 space-y-2">
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 w-max">
              <Percent className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">
              GST Compliant Billing
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Instant GST tax receipt invoices for client transparency and business records.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/30 border border-slate-200/60 dark:border-slate-800 space-y-2">
            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 w-max">
              <Clock className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">
              Fast Turnaround
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Rapid processing for passport photos, canvas prints, and custom frame orders.
            </p>
          </div>
        </div>
      </div>
    </form>
  );
}
