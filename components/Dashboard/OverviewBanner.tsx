'use client';

import React from 'react';
import Link from 'next/link';
import { StudioDetails } from '@/lib/types';
import { PlusCircle } from 'lucide-react';

interface OverviewBannerProps {
  ownerName?: string;
  onCreateInvoice?: () => void;
  studioInfo?: StudioDetails | null;
}

export default function OverviewBanner({
  ownerName = 'Laskhmanan',
  onCreateInvoice,
  studioInfo
}: OverviewBannerProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 text-white p-6 sm:p-8 shadow-xl shadow-indigo-950/20 border border-indigo-700/30">
      <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 rounded-full bg-indigo-500/20 blur-2xl pointer-events-none" />
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 text-indigo-200 text-xs font-semibold backdrop-blur-sm border border-white/10">
            <SparklesIcon className="w-3.5 h-3.5 text-amber-300" />
            <span>{studioInfo?.studio_name}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome back, {ownerName}!
          </h1>
          <p className="text-sm text-indigo-100/90 leading-relaxed">
            Track studio billing, monitor revenue metrics, manage frame printing catalogs, and prepare high-res print orders with ease.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/invoices/new"
            onClick={onCreateInvoice}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-white text-indigo-900 hover:bg-indigo-50 font-bold text-sm shadow-md transition-transform transform active:scale-95"
          >
            <PlusCircle className="w-4 h-4 text-indigo-600" />
            <span>Create Invoice</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

function SparklesIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  );
}
