import React from 'react';
import EntityManager from './common/EntityManager';
import { TESTIMONIAL_FIELDS } from './fieldDefs';

export default function TestimonialManager() {
  return (
    <EntityManager
      entity="Testimonial"
      title="Members & Testimonials"
      description="Written reviews, video testimonials and member success stories. They appear in the homepage carousel and on the Our Members page."
      fields={TESTIMONIAL_FIELDS}
      makeDefault={() => ({
        member_name: '',
        type: 'video',
        aspect_ratio: '16/9',
        visible: true,
        display_order: 99
      })}
      primary={(record) => record.member_name}
      secondary={(record) => record.quote}
      thumb={(record) => record.image_url}
      addLabel="Add testimonial"
    />
  );
}