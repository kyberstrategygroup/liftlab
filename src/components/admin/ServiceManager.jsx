import React from 'react';
import EntityManager from './common/EntityManager';
import { SERVICE_FIELDS } from './fieldDefs';

export default function ServiceManager() {
  return (
    <EntityManager
      entity="Service"
      title="Services & Programs"
      description="One source of truth for pricing and program details. Changes update the services page and every place the service is shown."
      fields={SERVICE_FIELDS}
      makeDefault={() => ({
        name: '',
        slug: '',
        icon: 'users',
        status: 'draft',
        cta_text: 'Start Now',
        cta_url: '/StartNow',
        display_order: 99
      })}
      primary={(record) => record.name}
      secondary={(record) => [record.price, record.billing_frequency].filter(Boolean).join(' · ')}
      thumb={(record) => record.image_url}
      addLabel="Add service"
    />
  );
}