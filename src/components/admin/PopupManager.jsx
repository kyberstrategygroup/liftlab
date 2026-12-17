import React from 'react';
import EntityManager from './common/EntityManager';
import { POPUP_FIELDS } from './fieldDefs';

export default function PopupManager() {
  return (
    <EntityManager
      entity="PopupCampaign"
      title="Pop-ups, Promotions & Announcements"
      description="Campaigns that appear over the website. Set the pages, schedule, delay and frequency for each one."
      fields={POPUP_FIELDS}
      makeDefault={() => ({
        name: '',
        title: '',
        active: false,
        frequency: 'session_once',
        delay_seconds: 3,
        show_desktop: true,
        show_mobile: true,
        bg_color: '#0a0a0a',
        text_color: '#ffffff',
        display_order: 1
      })}
      primary={(record) => record.name}
      secondary={(record) => (record.active ? `Active · ${record.title}` : `Inactive · ${record.title}`)}
      thumb={(record) => record.image_url}
      addLabel="New campaign"
    />
  );
}