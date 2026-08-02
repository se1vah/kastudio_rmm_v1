'use client';

import React, { useState, useEffect } from 'react';
import { StudioDetails } from '@/lib/types';
import StudioLogoCard from './StudioLogoCard';
import StudioDetailsForm from './StudioDetailsForm';
import { Info } from 'lucide-react';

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
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      <div className="flex items-center space-x-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm">
        <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
          <Info className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Studio Details & Branding Settings
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Configure studio contact info, address, owner details, and brand logo for client invoices.
          </p>
        </div>
      </div>

      <StudioLogoCard
        logoPreview={logoPreview}
        onFileSelect={handleFileSelect}
        onResetLogo={handleResetLogo}
      />

      <StudioDetailsForm
        formData={formData}
        onChange={handleFieldChange}
        onSubmit={handleSubmit}
        isSaving={isSaving}
      />
    </div>
  );
}
