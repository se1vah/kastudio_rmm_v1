'use client';

import React from 'react';
import { Invoice } from '@/lib/types';
import { CreditCard, Wallet, Smartphone, Landmark } from 'lucide-react';

interface PaymentModeSelectorProps {
  paymentMode: Invoice['payment_mode'];
  setPaymentMode: (mode: Invoice['payment_mode']) => void;
}

export default function PaymentModeSelector({
  paymentMode,
  setPaymentMode,
}: PaymentModeSelectorProps) {
  const modes = [
    { id: 'Cash', label: 'Cash Payment', icon: Wallet, img: '/payment_cash.png' },
    { id: 'UPI', label: 'UPI / QR Code', icon: Smartphone, img: '/payment_upi.png' },
    { id: 'Card', label: 'Card Swipe', icon: CreditCard, img: '/payment_card.png' },
    { id: 'NetBanking', label: 'Net Banking', icon: Landmark, img: '/payment_netbanking.png' },
  ];

  const selectedImg =
    paymentMode === 'Cash'
      ? '/payment_cash.png'
      : paymentMode === 'UPI'
      ? '/payment_upi.png'
      : paymentMode === 'Card'
      ? '/payment_card.png'
      : '/payment_netbanking.png';

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
        Payment Mode
      </label>

      {/* Screen View (Interactive Mode Buttons with Images) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 print:hidden">
        {modes.map((mode) => {
          const isSelected = paymentMode === mode.id;
          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => setPaymentMode(mode.id as Invoice['payment_mode'])}
              className={`flex flex-col items-center p-2.5 rounded-2xl border transition-all cursor-pointer select-none ${
                isSelected
                  ? 'bg-indigo-50 dark:bg-indigo-950/80 border-indigo-500 text-indigo-900 dark:text-indigo-200 shadow-md ring-2 ring-indigo-500/20 scale-[1.02]'
                  : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-white dark:hover:bg-slate-800'
              }`}
            >
              <div className="w-7 h-7 mb-1 flex items-center justify-center">
                <img
                  src={mode.img}
                  alt={mode.label}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    // Fallback to Lucide Icon if image fails to render
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <span className="text-[11px] font-bold">{mode.label}</span>
            </button>
          );
        })}
      </div>

      {/* Print View (Clean Formatted Text with Image) */}
      <div className="hidden print:flex items-center space-x-2 text-xs font-extrabold text-slate-900 py-1">
        <span>Payment Mode:</span>
        <img src={selectedImg} alt={paymentMode} className="w-5 h-5 object-contain" />
        <span>{paymentMode}</span>
      </div>
    </div>
  );
}
