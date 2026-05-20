import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useFinance } from '@/context/FinanceContext';
import { User, Mail, Globe, Palette } from 'lucide-react';

export default function Profile() {
  const { profile, updateProfile, t } = useFinance();
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newLang = formData.get('language') as string;
    let newCurrency = formData.get('currency') as string;

    // "англиар болгохоор мөнгөн тэмдэгт нь доллар" -> specific logical rule
    if (newLang === 'en' && profile.language === 'mn') {
      newCurrency = 'USD';
    } else if (newLang === 'mn' && profile.language === 'en') {
      newCurrency = 'MNT';
    }

    updateProfile({
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      currency: newCurrency,
      theme: formData.get('theme') as string,
      language: newLang,
    });
    setIsEditing(false);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] flex justify-between items-center">
          {t('profileSettings')}
          {!isEditing && (
            <Button onClick={() => setIsEditing(true)} variant="outline">{t('edit')}</Button>
          )}
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <CardHeader>
            <CardTitle className="text-[var(--text-primary)] flex items-center gap-2">
              <User className="w-5 h-5 text-indigo-400" />
              {t('personalInfo')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isEditing ? (
              <form id="profile-form" className="space-y-4" onSubmit={handleSave}>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">{t('name')}</label>
                  <Input name="name" defaultValue={profile.name} className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">{t('email')}</label>
                  <Input name="email" type="email" defaultValue={profile.email} className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" />
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-[var(--text-tertiary)]">{t('name')}</div>
                  <div className="text-[var(--text-primary)] font-medium">{profile.name}</div>
                </div>
                <div>
                  <div className="text-sm text-[var(--text-tertiary)] flex items-center gap-1">
                    <Mail className="w-4 h-4" /> {t('email')}
                  </div>
                  <div className="text-[var(--text-primary)] font-medium">{profile.email}</div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <CardHeader>
            <CardTitle className="text-[var(--text-primary)] flex items-center gap-2">
              <Globe className="w-5 h-5 text-indigo-400" />
              {t('appSettings')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isEditing ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">{t('language')}</label>
                  <select name="language" form="profile-form" defaultValue={profile.language} className="w-full bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] rounded-lg px-3 py-2 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="mn">Монгол</option>
                    <option value="en">English</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">{t('currency')}</label>
                  <select name="currency" form="profile-form" defaultValue={profile.currency} className="w-full bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] rounded-lg px-3 py-2 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="MNT">MNT (₮)</option>
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">{t('theme')}</label>
                  <select name="theme" form="profile-form" defaultValue={profile.theme} className="w-full bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] rounded-lg px-3 py-2 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="dark">Dark</option>
                    <option value="light">Light</option>
                  </select>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-[var(--text-tertiary)]">{t('language')}</div>
                  <div className="text-[var(--text-primary)] font-medium">{profile.language === 'en' ? 'English' : 'Монгол'}</div>
                </div>
                <div>
                  <div className="text-sm text-[var(--text-tertiary)]">{t('currency')}</div>
                  <div className="text-[var(--text-primary)] font-medium">{profile.currency}</div>
                </div>
                <div>
                  <div className="text-sm text-[var(--text-tertiary)] flex items-center gap-1">
                    <Palette className="w-4 h-4" /> {t('theme')}
                  </div>
                  <div className="text-[var(--text-primary)] font-medium capitalize">{profile.theme}</div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {isEditing && (
        <div className="flex justify-end gap-3 mt-6">
          <Button variant="outline" onClick={() => setIsEditing(false)}>{t('cancel')}</Button>
          <Button type="submit" form="profile-form">{t('save')}</Button>
        </div>
      )}
    </div>
  );
}
