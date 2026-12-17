import React from 'react';
import SettingsForm from './common/SettingsForm';
import NavigationManager from './NavigationManager';
import { HEADER_FIELDS } from './fieldDefs';
import { DEFAULT_HEADER } from '@/lib/siteContent';

export default function HeaderNavManager() {
  return (
    <div className="space-y-10">
      <SettingsForm
        group="header"
        title="Header & Navigation"
        description="Logo, menu, buttons and announcement bar. Changes apply to every page."
        fields={HEADER_FIELDS}
        defaults={DEFAULT_HEADER}
      />
      <NavigationManager location="header" />
    </div>
  );
}