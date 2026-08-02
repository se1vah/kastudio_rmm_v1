'use client';

import React from 'react';
import Link from 'next/link';
import { Camera, Phone, Mail, MapPin, Menu, X, Sun, Moon } from 'lucide-react';
import { StudioDetails } from '@/lib/types';

interface HeaderProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  logoUrl?: string | null;
  studioInfo?: StudioDetails | null;
}

export default function Header({
  mobileMenuOpen,
  setMobileMenuOpen,
  darkMode,
  setDarkMode,
  logoUrl,
  studioInfo,
}: HeaderProps) {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Branding Link */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 text-white shadow-md shadow-indigo-500/20 overflow-hidden border border-indigo-400/30 group-hover:scale-105 transition-transform">
              {logoUrl ? (
                <img src={logoUrl} alt="App Logo" className="w-full h-full object-cover" />
              ) : (
                <Camera className="w-5 h-5" />
              )}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-700 dark:from-white dark:via-indigo-200 dark:to-indigo-400 bg-clip-text text-transparent">
                  {studioInfo?.studio_name || 'KA STUDIO'}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  RMM
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
                Professional Photography, Framing & Printing Management
              </p>
            </div>
          </Link>

          {/* Quick Studio Contact Info from Database */}
          <div className="hidden lg:flex items-center space-x-6 text-xs text-slate-600 dark:text-slate-300">
            <a
              href={`tel:${studioInfo?.mobile || '+91 76390 90300'}`}
              className="flex items-center space-x-1.5 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-indigo-500" />
              <span className="font-medium">{studioInfo?.mobile || '+91 76390 90300'}</span>
            </a>
            <a
              href={`mailto:${studioInfo?.email || 'kastudiosrmm@gmail.com'}`}
              className="flex items-center space-x-1.5 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-indigo-500" />
              <span>{studioInfo?.email || 'kastudiosrmm@gmail.com'}</span>
            </a>
            <div className="flex items-center space-x-1.5 text-slate-500 dark:text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" />
              <span className="truncate max-w-[220px]">{studioInfo?.address || 'Thittakudi, Rameswaram, Tamilnadu - 623526'}</span>
            </div>
          </div>

          {/* Controls: Theme Switcher & Mobile Menu Toggle */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all focus:outline-none"
              title="Toggle Dark Mode"
              aria-label="Toggle Theme"
              suppressHydrationWarning
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
