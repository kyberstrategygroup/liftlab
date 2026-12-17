import React from 'react';
import SettingsForm from './common/SettingsForm';
import NavigationManager from './NavigationManager';
import { FOOTER_FIELDS } from './fieldDefs';
import { DEFAULT_FOOTER } from '@/lib/siteContent';

export default function FooterManager() {
  return (
    <div className="space-y-10">
      <SettingsForm
        group="footer"
        title="Footer Management"
        description="Contact details, links, tour, call to action and copyright. Applies site-wide."
        fields={FOOTER_FIELDS}
        defaults={DEFAULT_FOOTER}
      />
      <NavigationManager location="footer" />
    </div>
  );
}