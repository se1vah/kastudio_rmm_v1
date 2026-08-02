'use client';

import React, { useState, useEffect } from 'react';
import { StudioDetails } from '@/lib/types';
import StudioLogoCard from './StudioLogoCard';
import StudioDetailsForm from './StudioDetailsForm';
import { Camera, Sparkles } from 'lucide-react';

interface StudioProfileProps {
  studioInfo?: StudioDetails | null;
  onUpdateProfile?: (details: Partial<StudioDetails>, logoFile?: File | null, isResetLogo?: boolean) => Promise<void> | void;
  handleSaveStudioDetails?: (formData: FormData) => Promise<boolean | void> | void;
}

export default function StudioProfile({
  studioInfo,
  onUpdateProfile,
  handleSaveStudioDetails,
}: StudioProfileProps) {
  const [formData, setFormData] = useState<Partial<StudioDetails>>({});
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [isResetLogo, setIsResetLogo] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (studioInfo) {
      Promise.resolve().then(() => {
        setFormData({
          studio_name: studioInfo.studio_name || '',
          owner_name: studioInfo.owner_name || '',
          mobile: studioInfo.mobile || '',
          email: studioInfo.email || '',
          address: studioInfo.address || '',
        });
        setLogoPreview(studioInfo.logo || studioInfo.logo_url || null);
        setIsResetLogo(false);
      });
    }
  }, [studioInfo]);

  const handleFieldChange = (key: keyof StudioDetails, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleFileSelect = (file: File | null) => {
    setSelectedFile(file);
    if (file) {
      setLogoPreview(URL.createObjectURL(file));
      setIsResetLogo(false);
    }
  };

  const handleResetLogo = () => {
    setSelectedFile(null);
    setLogoPreview(null);
    setIsResetLogo(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (onUpdateProfile) {
        await onUpdateProfile(formData, selectedFile, isResetLogo);
      } else if (handleSaveStudioDetails) {
        const body = new FormData();
        body.append('studio_name', formData.studio_name || '');
        body.append('owner_name', formData.owner_name || '');
        body.append('mobile', formData.mobile || '');
        body.append('email', formData.email || '');
        body.append('address', formData.address || '');

        if (isResetLogo) {
          body.append('reset_logo', 'true');
        } else if (selectedFile) {
          body.append('logo', selectedFile);
        }

        await handleSaveStudioDetails(body);
      }
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Top Banner Header Card */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 border border-slate-800 p-6 sm:p-8 rounded-2xl shadow-xl text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 relative z-10">
          <div className="p-4 bg-indigo-600/30 rounded-2xl border border-indigo-500/30 text-indigo-300 flex-shrink-0 shadow-lg">
            <Camera className="w-10 h-10" />
          </div>

          <div className="space-y-1.5">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-[11px] font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Premier Photography & Framing Studio</span>
            </div>

            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white uppercase">
              {formData.studio_name || studioInfo?.studio_name || 'KA STUDIO RAMESWARAM'}
            </h1>

            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              Specialized in high-resolution portrait printing, custom glass frame fabrication, passport photography, and event album design.
            </p>
          </div>
        </div>
      </div>

      {/* Studio Logo Upload Section */}
      <StudioLogoCard
        logoPreview={logoPreview}
        onFileSelect={handleFileSelect}
        onResetLogo={handleResetLogo}
      />

      {/* Studio Contact & Location Details Form */}
      <StudioDetailsForm
        formData={formData}
        onChange={handleFieldChange}
        onSubmit={handleSubmit}
        isSaving={isSaving}
      />
    </div>
  );
}
