import React from 'react';
import EntityManager from './common/EntityManager';
import { TEAM_FIELDS } from './fieldDefs';

export default function TeamManager() {
  return (
    <EntityManager
      entity="Trainer"
      title="Team Management"
      description="Coaches shown on the homepage, the Meet the Team page and their own profile pages. Availability calendars stay linked to the coach's Google Calendar account."
      fields={TEAM_FIELDS}
      makeDefault={() => ({
        first_name: '',
        title: 'Senior Coach',
        active: true,
        display_order: 99
      })}
      primary={(record) => `${record.first_name || ''} ${record.last_name || ''}`.trim()}
      secondary={(record) => record.title}
      thumb={(record) => record.headshot_url}
      addLabel="Add team member"
    />
  );
}