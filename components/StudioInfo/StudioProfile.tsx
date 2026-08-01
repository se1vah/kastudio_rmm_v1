'use client';

import React, { useRef, useState, useEffect } from 'react';
import { StudioDetails } from '@/lib/types';
import {
  Camera,
  UserCheck,
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  Award,
  Sparkles,
  UploadCloud,
  RotateCcw,
  Image as ImageIcon,
  Save,
  Loader2,
} from 'lucide-react';

interface StudioProfileProps {
  studioInfo?: StudioDetails | null;
  onSaveStudioDetails?: (formData: FormData) => Promise<boolean>;
  showToast?: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export default function StudioProfile({
  studioInfo,
  onSaveStudioDetails,
  showToast,
}: StudioProfileProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [studioName, setStudioName] = useState('KA STUDIO RAMESWARAM');
  const [ownerName, setOwnerName] = useState('Laskhmanan');
  const [mobile, setMobile] = useState('+91 76390 90300');
  const [email, setEmail] = useState('kastudiosrmm@gmail.com');
  const [address, setAddress] = useState('Thittakudi, Rameswaram, Tamilnadu - 623526');

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (studioInfo) {
      if (studioInfo.studio_name) setStudioName(studioInfo.studio_name);
      if (studioInfo.owner_name) setOwnerName(studioInfo.owner_name);
      if (studioInfo.mobile) setMobile(studioInfo.mobile);
      if (studioInfo.email) setEmail(studioInfo.email);
      if (studioInfo.address) setAddress(studioInfo.address);
      if (studioInfo.logo_url) setPreviewUrl(studioInfo.logo_url);
    }
  }, [studioInfo]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      if (showToast) showToast('Invalid file format selected. Please upload a supported image format (PNG, JPG, SVG, WebP).', 'error');
      else alert('Invalid file format selected. Please upload a supported image format (PNG, JPG, SVG, WebP).');
      return;
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleResetLogo = async () => {
    if (!onSaveStudioDetails) return;
    setSaving(true);
    const formData = new FormData();
    formData.append('studio_name', studioName);
    formData.append('owner_name', ownerName);
    formData.append('mobile', mobile);
    formData.append('email', email);
    formData.append('address', address);
    formData.append('reset_logo', 'true');

    const ok = await onSaveStudioDetails(formData);
    setSaving(false);
    if (ok) {
      setSelectedFile(null);
      setPreviewUrl(null);
      if (showToast) showToast('Reset to default studio logo successfully.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onSaveStudioDetails) return;

    setSaving(true);
    const formData = new FormData();
    formData.append('studio_name', studioName.trim());
    formData.append('owner_name', ownerName.trim());
    formData.append('mobile', mobile.trim());
    formData.append('email', email.trim());
    formData.append('address', address.trim());

    if (selectedFile) {
      formData.append('logo', selectedFile);
    }

    const ok = await onSaveStudioDetails(formData);
    setSaving(false);

    if (ok) {
      setSelectedFile(null);
    }
  };

  const currentDisplayLogo = previewUrl || studioInfo?.logo_url || null;

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in max-w-4xl mx-auto">

      {/* Studio Header Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-950 text-white p-8 border border-indigo-800/40 shadow-xl">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">

          <div className="w-24 h-24 rounded-2xl bg-white dark:bg-slate-900 border-2 border-indigo-400/30 text-white flex items-center justify-center shadow-lg shadow-indigo-500/30 flex-shrink-0 overflow-hidden relative group">
            {currentDisplayLogo ? (
              <img
                src={currentDisplayLogo}
                alt="Studio Logo"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center">
                <Camera className="w-12 h-12 text-white" />
              </div>
            )}
          </div>

          <div className="space-y-2 text-center md:text-left flex-1">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 text-indigo-200 text-xs font-semibold backdrop-blur-md border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Premier Photography & Framing Studio</span>
            </div>
            <h1 className="text-3xl font-black tracking-tight uppercase">
              {studioName || 'KA STUDIO RAMESWARAM'}
            </h1>
            <p className="text-sm text-indigo-100/90 leading-relaxed max-w-xl">
              Specialized in high-resolution portrait printing, custom glass frame fabrication, passport photography, and event album design.
            </p>
          </div>

        </div>
      </div>

      {/* Dynamic App & Invoice Logo Upload Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 text-indigo-600 dark:text-indigo-400">
            <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-100 dark:border-indigo-900/50">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-slate-900 dark:text-white text-base">
                Studio Logo Upload
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Upload custom logo file.
              </p>
            </div>
          </div>

          {currentDisplayLogo && (
            <button
              onClick={handleResetLogo}
              type="button"
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 text-rose-500" />
              <span>Reset Default</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center">

          {/* Logo Preview Box */}
          <div className="flex flex-col items-center justify-center p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-2 text-center">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Logo Preview</span>
            <div className="w-20 h-20 rounded-2xl border-2 border-indigo-500/30 bg-white dark:bg-slate-900 flex items-center justify-center overflow-hidden shadow-md">
              {currentDisplayLogo ? (
                <img src={currentDisplayLogo} alt="App Logo" className="w-full h-full object-cover" />
              ) : (
                <Camera className="w-8 h-8 text-indigo-500" />
              )}
            </div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
              {currentDisplayLogo ? (selectedFile ? 'New File Ready to Save' : 'Custom Logo Saved') : 'Default Logo Active'}
            </span>
          </div>

          {/* Upload Dropzone */}
          <div className="md:col-span-2 space-y-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png, image/jpeg, image/webp, image/svg+xml"
              onChange={handleFileSelect}
              className="hidden"
            />

            <div
              onClick={() => fileInputRef.current?.click()}
              className="group border-2 border-dashed border-indigo-300 dark:border-indigo-800 hover:border-indigo-500 dark:hover:border-indigo-500 rounded-2xl p-6 text-center bg-indigo-50/30 dark:bg-indigo-950/20 hover:bg-indigo-50/80 dark:hover:bg-indigo-950/40 transition-all cursor-pointer space-y-2"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 mx-auto flex items-center justify-center group-hover:scale-110 transition-transform">
                <UploadCloud className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                  {selectedFile ? `Selected: ${selectedFile.name}` : 'Click to select logo file to upload to server'}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Supports PNG, JPG, WebP or SVG format. Saved directly to server filesystem.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Editable Info Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        {/* Studio Name & Owner */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center space-x-3 text-indigo-600 dark:text-indigo-400">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950">
              <UserCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">
              Studio & Leadership
            </h3>
          </div>
          <div className="space-y-2">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase">Studio Name</label>
              <input
                type="text"
                value={studioName}
                onChange={(e) => setStudioName(e.target.value)}
                className="w-full px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase">Proprietor / Manager</label>
              <input
                type="text"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                className="w-full px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold"
              />
            </div>
          </div>
        </div>

        {/* Contact Mobile */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center space-x-3 text-emerald-600 dark:text-emerald-400">
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">
              Direct Contact
            </h3>
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Mobile Hotline</label>
            <input
              type="text"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="w-full px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold"
            />
          </div>
        </div>

        {/* Email Address */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center space-x-3 text-purple-600 dark:text-purple-400">
            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">
              Official Email
            </h3>
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Business Correspondence Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold"
            />
          </div>
        </div>

        {/* Physical Address */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center space-x-3 text-amber-600 dark:text-amber-400">
            <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">
              Studio Location
            </h3>
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Full Studio Address</label>
            <textarea
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold"
            />
          </div>
        </div>

      </div>

      {/* Save Button */}
      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={saving}
          className="flex items-center space-x-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-xs shadow-lg transition-all active:scale-95 disabled:opacity-50"
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          <span>{saving ? 'Saving to Database...' : 'Save Studio Details & Upload Logo'}</span>
        </button>
      </div>

      {/* Services & Quality Guarantee */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h2 className="font-extrabold text-slate-900 dark:text-white text-base">
          Studio Services & Offerings
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-1">
            <Award className="w-4 h-4 text-indigo-500" />
            <p className="font-bold text-slate-900 dark:text-white">Glass & Wood Framing</p>
            <p className="text-slate-500 dark:text-slate-400">Custom sizes from 4x4 to 30x60 inches with synthetic glass protection.</p>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-1">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <p className="font-bold text-slate-900 dark:text-white">GST Compliant Billing</p>
            <p className="text-slate-500 dark:text-slate-400">Instant GST tax receipt invoices for client transparency and business records.</p>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-1">
            <Clock className="w-4 h-4 text-purple-500" />
            <p className="font-bold text-slate-900 dark:text-white">Fast Turnaround</p>
            <p className="text-slate-500 dark:text-slate-400">Rapid processing for passport photos, canvas prints, and custom frame orders.</p>
          </div>
        </div>
      </div>

    </form>
  );
}
