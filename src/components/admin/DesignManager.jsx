import React from 'react';
import SettingsForm from './common/SettingsForm';
import { DESIGN_FIELDS } from './fieldDefs';
import { DEFAULT_DESIGN } from '@/lib/siteContent';

export default function DesignManager() {
  return (
    <div className="space-y-6">
      <SettingsForm
        group="design"
        title="Website Design & Branding"
        description="Global colours, typography, buttons and spacing. Page and section level overrides live in Page Management."
        fields={DESIGN_FIELDS}
        defaults={DEFAULT_DESIGN}
      />
      <div className="border border-zinc-800 p-4 text-sm text-zinc-400">
        <p className="font-bold text-white uppercase tracking-wider text-xs mb-2">Where these apply</p>
        <p>
          Brand colours drive every primary button and accent on the site. Section backgrounds, text
          colours and alignment can be overridden per section inside Page Management.
        </p>
      </div>
    </div>
  );
}