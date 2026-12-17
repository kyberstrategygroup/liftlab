import React from 'react';
import SettingsForm from './common/SettingsForm';
import { SITE_FIELDS } from './fieldDefs';
import { DEFAULT_SITE } from '@/lib/siteContent';

export default function SiteSettingsManager({ user }) {
  return (
    <div className="space-y-10">
      <SettingsForm
        group="site"
        title="Website Settings"
        description="Business details used across the site, booking notices and timezone."
        fields={SITE_FIELDS}
        defaults={DEFAULT_SITE}
      />

      <div className="border border-zinc-800 p-4">
        <h3 className="text-sm font-black text-white uppercase tracking-wider mb-3">Your account</h3>
        <div className="grid sm:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-xs uppercase tracking-wider text-zinc-500 mb-1">Email</p>
            <p className="text-white">{user?.email}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-zinc-500 mb-1">Name</p>
            <p className="text-white">{user?.full_name || '—'}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-zinc-500 mb-1">Role</p>
            <p className="text-white">{user?.role || 'admin'}</p>
          </div>
        </div>
        <p className="text-xs text-zinc-500 mt-4">
          Passwords, login methods and app users are managed in the Base44 dashboard under
          Settings → Authentication and App Users.
        </p>
      </div>
    </div>
  );
}