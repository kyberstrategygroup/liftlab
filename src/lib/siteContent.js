/**
 * Site content map.
 * Every editable field on the public website is declared here with its
 * current live value as the default, so the site renders identically even
 * before an admin saves anything. Admins override these values from the
 * dashboard; overrides are stored in the EditableContent entity.
 */

export const CONTENT_PAGES = [
  {
    id: 'Home',
    name: 'Home',
    slug: '/',
    parent: null,
    order: 1,
    sections: [
      {
        id: 'hero',
        label: 'Hero',
        fields: [
          { key: 'hero-line-1', label: 'Headline line 1', type: 'text', default: 'Personal Training' },
          { key: 'hero-line-2', label: 'Headline line 2', type: 'text', default: 'In Kingston' },
          { key: 'hero-subtitle', label: 'Subheading', type: 'textarea', default: "We help busy adults get stronger, move better, and stay active for life. Semi-Private+ combines individualized coaching with the team energy of a small group. It's the best of both worlds!" },
          { key: 'hero-video', label: 'Background video (YouTube URL)', type: 'video', default: 'https://www.youtube.com/watch?v=RMXYvhU__DE' },
          { key: 'hero-logo', label: 'Hero logo image', type: 'image', default: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694b80b3d28da37df32ecb33/c7e7092e7_LL-40-dark-bckgrnd.png' },
          { key: 'hero-cta1-text', label: 'Primary button text', type: 'text', default: 'Get Started Now' },
          { key: 'hero-cta1-link', label: 'Primary button link', type: 'link', default: '/StartNow' },
          { key: 'hero-cta2-text', label: 'Secondary button text', type: 'text', default: 'Meet The Coaches' },
          { key: 'hero-cta2-link', label: 'Secondary button link', type: 'link', default: '/Team' }
        ]
      },
      {
        id: 'why',
        label: 'Why Train With Us',
        fields: [
          { key: 'why-subtitle', label: 'Subheading', type: 'text', default: 'The LiftLab Difference' },
          { key: 'why-title', label: 'Heading', type: 'text', default: 'Why Train With Us' },
          { key: 'why-1-title', label: 'Point 1 title', type: 'text', default: 'Community First' },
          { key: 'why-1-desc', label: 'Point 1 description', type: 'textarea', default: 'Train alongside driven individuals who push each other to be better. No egos, just effort.' },
          { key: 'why-2-title', label: 'Point 2 title', type: 'text', default: 'Individualized Programming' },
          { key: 'why-2-desc', label: 'Point 2 description', type: 'textarea', default: 'Your program is built for you—your goals, your schedule, your current abilities.' },
          { key: 'why-3-title', label: 'Point 3 title', type: 'text', default: 'Progressive System' },
          { key: 'why-3-desc', label: 'Point 3 description', type: 'textarea', default: 'Structured progressions that build real, lasting strength over time. No random workouts.' },
          { key: 'why-4-title', label: 'Point 4 title', type: 'text', default: 'Expert Coaching' },
          { key: 'why-4-desc', label: 'Point 4 description', type: 'textarea', default: 'Every session is coached. Form is corrected. Progress is tracked. Nothing slips through.' }
        ]
      },
      {
        id: 'testimonials',
        label: 'Member Testimonials',
        fields: [
          { key: 'test-subtitle', label: 'Subheading', type: 'text', default: 'Real Stories' },
          { key: 'test-title', label: 'Heading', type: 'text', default: 'Testimonials' }
        ]
      },
      {
        id: 'training',
        label: 'Training Options',
        fields: [
          { key: 'training-subtitle', label: 'Subheading', type: 'text', default: 'Training Options' },
          { key: 'training-title', label: 'Heading', type: 'text', default: 'How You Can Train' },
          { key: 'training-1-title', label: 'Option 1 title', type: 'text', default: 'Semi-Private+' },
          { key: 'training-1-desc', label: 'Option 1 description', type: 'textarea', default: 'Small-group coaching (1-6 people) with customized programming and hands-on coaching. The most cost-effective way to train with expert oversight.' },
          { key: 'training-2-title', label: 'Option 2 title', type: 'text', default: 'Private Training' },
          { key: 'training-2-desc', label: 'Option 2 description', type: 'textarea', default: 'One-on-one coaching with fully personalized programming, mindset support, and accountability. The highest level of individual attention.' },
          { key: 'training-video', label: 'Section video (YouTube URL)', type: 'video', default: 'https://www.youtube.com/watch?v=l5En9KuB2Nw' },
          { key: 'training-cta-text', label: 'Button text', type: 'text', default: 'View All Services' },
          { key: 'training-cta-link', label: 'Button link', type: 'link', default: '/Services' }
        ]
      }
    ]
  },
  {
    id: 'Services',
    name: 'Our Services',
    slug: '/Services',
    parent: null,
    order: 2,
    sections: [
      {
        id: 'hero',
        label: 'Hero',
        fields: [
          { key: 'svc-hero-subtitle', label: 'Subheading', type: 'text', default: 'What We Offer' },
          { key: 'svc-hero-title', label: 'Heading', type: 'text', default: 'Our Services' },
          { key: 'svc-hero-desc', label: 'Description', type: 'textarea', default: 'Every option includes expert coaching, individualized programming, and access to our training community.' }
        ]
      },
      {
        id: 'cta',
        label: 'Bottom Call To Action',
        fields: [
          { key: 'svc-cta-title', label: 'Heading', type: 'text', default: 'Not Sure Which Is Right For You?' },
          { key: 'svc-cta-desc', label: 'Description', type: 'textarea', default: "Book a free consultation. We'll discuss your goals and recommend the best fit." },
          { key: 'svc-cta-button', label: 'Button text', type: 'text', default: 'Schedule Consult' }
        ]
      }
    ]
  },
  {
    id: 'Memberships',
    name: 'Our Members',
    slug: '/Memberships',
    parent: null,
    order: 3,
    sections: [
      {
        id: 'hero',
        label: 'Hero',
        fields: [
          { key: 'mem-hero-subtitle', label: 'Subheading', type: 'text', default: 'Our Community' },
          { key: 'mem-hero-title', label: 'Heading', type: 'text', default: 'The Lab Rats' },
          { key: 'mem-hero-desc', label: 'Description', type: 'textarea', default: 'More than a gym. A community built on consistency, accountability, and showing up for each other.' }
        ]
      },
      {
        id: 'stats',
        label: 'Member Stats',
        fields: [
          { key: 'mem-stat-1-value', label: 'Stat 1 value', type: 'text', default: '92%' },
          { key: 'mem-stat-1-label', label: 'Stat 1 label', type: 'text', default: 'Member Retention Rate' },
          { key: 'mem-stat-2-value', label: 'Stat 2 value', type: 'text', default: '4.2' },
          { key: 'mem-stat-2-label', label: 'Stat 2 label', type: 'text', default: 'Average Years as Member' },
          { key: 'mem-stat-3-value', label: 'Stat 3 value', type: 'text', default: '500+' },
          { key: 'mem-stat-3-label', label: 'Stat 3 label', type: 'text', default: 'Active Members' },
          { key: 'mem-stat-4-value', label: 'Stat 4 value', type: 'text', default: '15+' },
          { key: 'mem-stat-4-label', label: 'Stat 4 label', type: 'text', default: 'Years Coaching Experience' }
        ]
      },
      {
        id: 'stories',
        label: 'Member Stories',
        fields: [
          { key: 'mem-stories-subtitle', label: 'Subheading', type: 'text', default: 'Real Stories' },
          { key: 'mem-stories-title', label: 'Heading', type: 'text', default: 'Member Testimonials' }
        ]
      },
      {
        id: 'values',
        label: 'Community Values',
        fields: [
          { key: 'mem-values-subtitle', label: 'Subheading', type: 'text', default: 'What We Value' },
          { key: 'mem-values-title', label: 'Heading', type: 'text', default: 'The LiftLab Way' },
          { key: 'mem-value-1-title', label: 'Value 1 title', type: 'text', default: 'Consistency Over Intensity' },
          { key: 'mem-value-1-desc', label: 'Value 1 description', type: 'textarea', default: "We're not here for 6-week transformations. We're building habits that last years, not weeks." },
          { key: 'mem-value-2-title', label: 'Value 2 title', type: 'text', default: 'Community Accountability' },
          { key: 'mem-value-2-desc', label: 'Value 2 description', type: 'textarea', default: "Your training partners notice when you're not there. That social fabric is part of the program." },
          { key: 'mem-value-3-title', label: 'Value 3 title', type: 'text', default: 'Process Over Outcome' },
          { key: 'mem-value-3-desc', label: 'Value 3 description', type: 'textarea', default: 'Results come from showing up and trusting the process. We focus on the work, not the scale.' }
        ]
      },
      {
        id: 'cta',
        label: 'Call To Action',
        fields: [
          { key: 'mem-cta-title', label: 'Heading', type: 'text', default: 'Ready to Join?' },
          { key: 'mem-cta-desc', label: 'Description', type: 'textarea', default: "Start with a consultation. We'll make sure we're the right fit for each other." },
          { key: 'mem-cta-button', label: 'Button text', type: 'text', default: 'Schedule Consult' }
        ]
      }
    ]
  },
  {
    id: 'Team',
    name: 'Meet The Team',
    slug: '/Team',
    parent: null,
    order: 4,
    sections: [
      {
        id: 'hero',
        label: 'Hero',
        fields: [
          { key: 'team-hero-subtitle', label: 'Subheading', type: 'text', default: 'The Coaches' },
          { key: 'team-hero-title', label: 'Heading', type: 'text', default: 'Meet The Team' },
          { key: 'team-hero-desc', label: 'Description', type: 'textarea', default: "Experienced coaches who've dedicated their careers to helping people get stronger." }
        ]
      },
      {
        id: 'join',
        label: 'Join The Team',
        fields: [
          { key: 'team-join-title', label: 'Heading', type: 'text', default: 'Want to Coach With Us?' },
          { key: 'team-join-desc', label: 'Description', type: 'textarea', default: "We're always looking for passionate coaches who share our values. Reach out to learn about opportunities." }
        ]
      },
      {
        id: 'cta',
        label: 'Call To Action',
        fields: [
          { key: 'team-cta-title', label: 'Heading', type: 'text', default: 'Ready to Train With Us?' },
          { key: 'team-cta-desc', label: 'Description', type: 'textarea', default: 'Book a consultation and meet the coaches in person.' },
          { key: 'team-cta-button', label: 'Button text', type: 'text', default: 'Schedule Consult' }
        ]
      }
    ]
  },
  {
    id: 'About',
    name: 'About',
    slug: '/About',
    parent: null,
    order: 5,
    sections: [
      {
        id: 'hero',
        label: 'Hero',
        fields: [
          { key: 'about-hero-subtitle', label: 'Subheading', type: 'text', default: 'Our Story' },
          { key: 'about-hero-title', label: 'Heading', type: 'text', default: 'About LiftLab' },
          { key: 'about-hero-desc', label: 'Description', type: 'textarea', default: 'Built by coaches who got tired of watching people spin their wheels in commercial gyms.' }
        ]
      },
      {
        id: 'mission',
        label: 'Mission',
        fields: [
          { key: 'about-mission-subtitle', label: 'Subheading', type: 'text', default: 'Our Mission' },
          { key: 'about-mission-title', label: 'Heading', type: 'text', default: 'Why We Exist' },
          { key: 'about-mission-body', label: 'Mission paragraphs (one per line)', type: 'richtext', default: 'LiftLab was founded on a simple observation: most people fail at fitness not because they lack motivation, but because they lack proper support. Commercial gyms offer equipment, not guidance. Personal training is often unaffordable. And group fitness rarely accounts for individual needs.\nWe built something different. Semi-private coaching combines the accountability of personal training with the energy of group fitness—at a price point that makes long-term commitment possible.\nEvery member gets an individualized program. Every session is coached. Progress is tracked, form is corrected, and no one falls through the cracks.' },
          { key: 'about-mission-image', label: 'Mission image', type: 'image', default: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80' }
        ]
      },
      {
        id: 'values',
        label: 'Values',
        fields: [
          { key: 'about-values-subtitle', label: 'Subheading', type: 'text', default: 'What We Believe' },
          { key: 'about-values-title', label: 'Heading', type: 'text', default: 'Our Values' },
          { key: 'about-value-1-title', label: 'Value 1 title', type: 'text', default: 'No Shortcuts' },
          { key: 'about-value-1-desc', label: 'Value 1 description', type: 'textarea', default: "Real results come from consistent effort over time. We don't promise quick fixes because they don't exist." },
          { key: 'about-value-2-title', label: 'Value 2 title', type: 'text', default: 'Community Matters' },
          { key: 'about-value-2-desc', label: 'Value 2 description', type: 'textarea', default: 'Training alongside others who share your values creates accountability that no app can replicate.' },
          { key: 'about-value-3-title', label: 'Value 3 title', type: 'text', default: 'Coaching Is Essential' },
          { key: 'about-value-3-desc', label: 'Value 3 description', type: 'textarea', default: 'Information is everywhere. What people need is someone who knows them, watches their form, and adjusts their program.' }
        ]
      },
      {
        id: 'contact',
        label: 'Contact & Location',
        fields: [
          { key: 'about-contact-subtitle', label: 'Subheading', type: 'text', default: 'Get In Touch' },
          { key: 'about-contact-title', label: 'Heading', type: 'text', default: 'Contact & Location' },
          { key: 'about-contact-address', label: 'Address', type: 'textarea', default: 'Kingston, Ontario\nCanada' },
          { key: 'about-contact-email', label: 'Email', type: 'text', default: 'contact@liftlab.ca' },
          { key: 'about-contact-phone', label: 'Phone', type: 'text', default: '(613) 627-3054' },
          { key: 'about-contact-hours', label: 'Hours', type: 'textarea', default: 'Open 24/7\nMonday - Sunday: 24 Hours' },
          { key: 'about-map-embed', label: 'Map embed URL', type: 'text', default: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2858.033049802744!2d-76.56923689999999!3d44.247562599999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cd2ade099a80859%3A0x77d23c616b55bc53!2sLift%20Lab!5e0!3m2!1sen!2sca!4v1766884161435!5m2!1sen!2sca' }
        ]
      },
      {
        id: 'cta',
        label: 'Call To Action',
        fields: [
          { key: 'about-cta-title', label: 'Heading', type: 'text', default: 'Come See The Space' },
          { key: 'about-cta-desc', label: 'Description', type: 'textarea', default: 'Book a tour and consultation. No pressure, just conversation.' },
          { key: 'about-cta-button', label: 'Button text', type: 'text', default: 'Schedule Consult' }
        ]
      }
    ]
  },
  {
    id: 'StartNow',
    name: 'Start Now',
    slug: '/StartNow',
    parent: null,
    order: 6,
    sections: [
      {
        id: 'hero',
        label: 'Hero',
        fields: [
          { key: 'sn-hero-title', label: 'Heading', type: 'text', default: 'Personal Training Designed For Real Life' },
          { key: 'sn-hero-desc', label: 'Description', type: 'textarea', default: "Join 500+ Kingston residents who've already changed their lives at Lift Lab." }
        ]
      },
      {
        id: 'booking',
        label: 'Booking & Enrollment',
        fields: [
          { key: 'sn-booking-title', label: 'Booking heading', type: 'text', default: 'Start Your Fitness Journey Today' },
          { key: 'sn-booking-subtitle', label: 'Booking subheading', type: 'text', default: "We'll learn your goals and help choose the right path for you" },
          { key: 'sn-enroll-text', label: 'Enroll button text', type: 'text', default: 'Skip the call, enroll now & claim my free week' },
          { key: 'sn-enroll-url', label: 'Enroll button link', type: 'link', default: 'https://kinectmp.ca/clients/YGK-Lift%20Lab-1/plan/6ac46cf285d12ead3f7dbb3e' }
        ]
      },
      {
        id: 'hours',
        label: 'General Hours',
        fields: [
          { key: 'sn-hours-title', label: 'Heading', type: 'text', default: 'General Hours' },
          { key: 'sn-hours-1', label: 'Line 1', type: 'text', default: 'Gym Hours: Monday to Sunday (Open 24 Hours)' },
          { key: 'sn-hours-2', label: 'Line 2', type: 'text', default: 'Training Session Hours: 5:30 am to 8:00 pm' }
        ]
      },
      {
        id: 'foundation',
        label: 'Foundation Table',
        fields: [
          { key: 'sn-foundation-eyebrow', label: 'Small heading', type: 'text', default: '5 Month Package' },
          { key: 'sn-foundation-title', label: 'Heading', type: 'text', default: 'The Foundation' },
          { key: 'sn-foundation-essential-name', label: 'First column name', type: 'text', default: 'Essential' },
          { key: 'sn-foundation-gold-name', label: 'Second column name', type: 'text', default: 'Gold' },
          { key: 'sn-foundation-essential-url', label: 'First column enroll link', type: 'link', default: 'https://kinectmp.ca/clients/YGK-Lift%20Lab-1/plan/6a8f2d09d2ade9bc55f7f6b3' },
          { key: 'sn-foundation-gold-url', label: 'Second column enroll link', type: 'link', default: 'https://kinectmp.ca/clients/YGK-Lift%20Lab-1/plan/6a8f2dcbd2ade9bc55f7ff82' },
          { key: 'sn-foundation-essential-cta', label: 'First column button text', type: 'text', default: 'Enroll Essential' },
          { key: 'sn-foundation-gold-cta', label: 'Second column button text', type: 'text', default: 'Enroll Gold' },
          { key: 'sn-foundation-note', label: 'Note under the table', type: 'text', default: 'Earn 1 week FREE when you skip the call and enroll today' }
        ]
      },
      {
        id: 'schedule',
        label: 'Weekly Schedule',
        fields: [
          { key: 'sn-schedule-eyebrow', label: 'Small heading', type: 'text', default: 'Weekly Schedule' },
          { key: 'sn-schedule-title', label: 'Heading', type: 'text', default: 'Semi-Private+ Schedule' }
        ]
      }
    ]
  },
  {
    id: 'ChallengeApplication',
    name: '8-Week Challenge',
    slug: '/ChallengeApplication',
    parent: null,
    order: 7,
    sections: [
      {
        id: 'form',
        label: 'Challenge Form',
        fields: [
          { key: 'ch-title', label: 'Form heading', type: 'text', default: '8-Week Challenge Application' },
          { key: 'ch-description', label: 'Form description', type: 'textarea', default: "Transform your body in 8 weeks. Commit to the process, and if you complete the program, we'll give you your money back." }
        ]
      }
    ]
  },
  {
    id: 'PromoOffer',
    name: 'Promo Offer',
    slug: '/PromoOffer',
    parent: 'StartNow',
    order: 1,
    sections: [
      {
        id: 'hero',
        label: 'Hero',
        fields: [
          { key: 'promo-hero-title', label: 'Heading', type: 'text', default: '5 Months For 4' }
        ]
      }
    ]
  }
];

export const SECTION_TEMPLATES = [
  { type: 'hero', label: 'Hero section' },
  { type: 'text', label: 'Text section' },
  { type: 'image_text', label: 'Image and text' },
  { type: 'video', label: 'Video section' },
  { type: 'gallery', label: 'Image gallery' },
  { type: 'service_cards', label: 'Service cards' },
  { type: 'pricing', label: 'Pricing table' },
  { type: 'team', label: 'Team member grid' },
  { type: 'testimonials', label: 'Testimonial carousel' },
  { type: 'faq', label: 'Frequently asked questions' },
  { type: 'contact', label: 'Contact form' },
  { type: 'cta', label: 'Call to action' },
  { type: 'banner', label: 'Promotional banner' },
  { type: 'columns', label: 'Multi-column section' },
  { type: 'spacer', label: 'Spacer' },
  { type: 'divider', label: 'Divider' }
];

export function getPageDefinition(pageId) {
  return CONTENT_PAGES.find((p) => p.id === pageId);
}

export function getFieldDefinition(pageId, key) {
  const page = getPageDefinition(pageId);
  if (!page) return null;
  for (const section of page.sections) {
    const field = section.fields.find((f) => f.key === key);
    if (field) return { ...field, section: section.id };
  }
  return null;
}

export const DEFAULT_HEADER = {
  logo_url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694b80b3d28da37df32ecb33/c7e7092e7_LL-40-dark-bckgrnd.png',
  logo_alt: 'LiftLab Logo',
  logo_height: 40,
  logo_link: '/',
  show_brand_text: true,
  brand_text: 'Lift',
  brand_accent: 'Lab',
  brand_color: '#ffffff',
  brand_accent_color: '#3b82f6',
  bg_color: '#000000',
  bg_opacity: 95,
  link_color: '#d4d4d8',
  link_hover_color: '#ffffff',
  sticky: true,
  transparent_at_top: true,
  cta_text: 'Start Now',
  cta_url: '/StartNow',
  show_member_login: true,
  member_login_text: 'Member Login',
  announcement_enabled: false,
  announcement_text: 'New here? Your first week is on us.',
  announcement_url: '/StartNow',
  announcement_bg: '#2563eb',
  announcement_text_color: '#ffffff'
};

export const DEFAULT_FOOTER = {
  logo_url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694b80b3d28da37df32ecb33/0d5329e27_LL-40-blackpng.png',
  logo_alt: 'LiftLab Logo',
  brand_text: 'Lift',
  brand_accent: 'Lab',
  description: 'Where serious training happens. Semi-private coaching and individualized programming in Kingston, Ontario.',
  address: 'Kingston, Ontario',
  phone: '(613) 627-3054',
  phone_link: '+16136273054',
  email: 'contact@liftlab.ca',
  hours: 'Open 24/7',
  nav_title: 'Navigate',
  contact_title: 'Contact',
  social_title: 'Follow',
  facebook: 'https://www.facebook.com/ygkliftlab',
  instagram: 'https://www.instagram.com/liftlabkingston',
  youtube: 'https://www.youtube.com/@liftlab2021',
  show_tour: true,
  tour_title: 'Explore The Space',
  tour_subtitle: 'Virtual Tour',
  tour_embed: 'https://unbranded.youriguide.com/ygk_lift_lab',
  show_cta: true,
  cta_title: 'Ready to Start?',
  cta_description: "Book a free consultation and let's talk about your goals.",
  cta_button_text: 'Start Now',
  cta_button_url: '/StartNow',
  copyright: '© {year} LiftLab. All rights reserved.',
  privacy_url: '#',
  terms_url: '#',
  show_admin_link: true,
  bg_color: '#000000',
  text_color: '#ffffff',
  muted_color: '#a1a1aa',
  accent_color: '#2563eb'
};

export const DEFAULT_DESIGN = {
  primary_color: '#2563eb',
  primary_hover_color: '#1d4ed8',
  secondary_color: '#0a0a0a',
  accent_color: '#3b82f6',
  background_dark: '#09090b',
  background_light: '#ffffff',
  heading_color: '#09090b',
  body_text_color: '#3f3f46',
  font_heading: 'Klavika',
  font_body: 'Inter',
  heading_weight: '900',
  heading_tracking: '-0.02em',
  button_radius: 0,
  card_radius: 0,
  section_spacing: 'md',
  content_width: 'standard',
  animations: true
};

export const DEFAULT_SEO = {
  site_title: 'LiftLab | Personal Training in Kingston',
  title_template: '{page} | LiftLab',
  meta_description: 'Semi-private personal training in Kingston, Ontario. Individualized programming, expert coaching, and a community built on accountability.',
  og_image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694b80b3d28da37df32ecb33/c7e7092e7_LL-40-dark-bckgrnd.png',
  twitter_handle: '',
  canonical_base: 'https://liftlab.ca',
  index_site: true,
  sitemap_enabled: true,
  business_name: 'LiftLab',
  business_phone: '(613) 627-3054',
  business_address: 'Kingston, Ontario, Canada',
  business_hours: 'Mo-Su 00:00-24:00'
};

export const DEFAULT_SITE = {
  business_name: 'LiftLab',
  tagline: 'Where Serious Training Happens',
  email: 'contact@liftlab.ca',
  phone: '(613) 627-3054',
  address: 'Kingston, Ontario',
  booking_notice: 'Sessions are bookable up to 5 days in advance.',
  currency: 'CAD',
  timezone: 'America/Toronto',
  maintenance_mode: false
};

export const DEFAULT_HEADER_NAV = [
  { label: 'Our Services', url: '/Services', display_order: 1, location: 'header' },
  { label: 'Our Members', url: '/Memberships', display_order: 2, location: 'header' },
  { label: 'Meet The Team', url: '/Team', display_order: 3, location: 'header' },
  { label: 'About', url: '/About', display_order: 4, location: 'header' }
];

export const DEFAULT_FOOTER_NAV = [
  { label: 'Start Now', url: '/StartNow', display_order: 1, location: 'footer' },
  { label: 'Our Services', url: '/Services', display_order: 2, location: 'footer' },
  { label: 'Our Members', url: '/Memberships', display_order: 3, location: 'footer' },
  { label: 'Meet The Team', url: '/Team', display_order: 4, location: 'footer' },
  { label: 'Book a Session', url: '/StartNow', display_order: 5, location: 'footer' },
  { label: 'About', url: '/About', display_order: 6, location: 'footer' },
  { label: '8-Week Challenge', url: '/ChallengeApplication', display_order: 7, location: 'footer' }
];

const SEMI_PRIVATE_TIERS = [
  {
    name: 'ESSENTIAL',
    features: ['2 Weekly Sessions', '1 Bring-a-friend Pass per year', '1 week Priority Booking'],
    plans: [
      { row: 'Annual Contract', rowNote: '*$500 Early Termination Fee', price: '$119.99/week', link: 'https://kinectmp.ca/clients/YGK-Lift%20Lab-1/info?selectedFacilityID=610d0c1db463aa70bd213b91&selectedPlanIDs=69f3f973dde69d208886b060' },
      { row: 'No Contract', rowNote: '+Freezable', price: '$149.99/week', link: 'https://kinectmp.ca/clients/YGK-Lift%20Lab-1/plan/6a1b8511b5238ac9c47bc7b7' }
    ]
  },
  {
    name: 'GOLD',
    features: ['Unlimited Weekly Sessions', '1 Bring-a-friend Pass per month', '4 week Priority Booking'],
    plans: [
      { row: 'Annual Contract', rowNote: '*$500 Early Termination Fee', price: '$219.99/week', link: 'https://kinectmp.ca/clients/YGK-Lift%20Lab-1/plan/6a1ce909b5238ac9c47f4ee9' },
      { row: 'No Contract', rowNote: '+Freezable', price: '$274.99/week', link: 'https://kinectmp.ca/clients/YGK-Lift%20Lab-1/plan/6a74f38ae8ebe980dd8a8c08' }
    ]
  }
];

export const DEFAULT_SERVICES = [
  {
    name: 'Semi-Private+',
    slug: 'semi-private',
    icon: 'users',
    short_description: "Semi-private setting with individualized programming. You get personal coaching while training alongside others for 1/2 the cost of private training. It's the best of both worlds.",
    full_description: "Semi-private setting with individualized programming. You get personal coaching while training alongside others for 1/2 the cost of private training. It's the best of both worlds.",
    perks: [
      '1-on-1 Movement and Posture Analysis',
      '1-on-1 Tune Up Sessions',
      'Training Foundations Video Playlist',
      'Customized Training Program',
      'Train with 1-6 people max',
      'Flexible Booking',
      '24/7 Facility Access',
      'Progress Review every 4 Months',
      'Nutrition & Lifestyle Coaching'
    ],
    image_url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694b80b3d28da37df32ecb33/cf46b6628_sptopt.jpg',
    popular: true,
    featured: true,
    display_order: 1,
    cta_text: 'Start Now',
    cta_url: '/StartNow',
    tiers_json: JSON.stringify(SEMI_PRIVATE_TIERS)
  },
  {
    name: 'Private Training',
    slug: 'private',
    icon: 'user',
    short_description: 'One-on-one coaching for those who want maximum attention and customization. Ideal for specific goals, injury rehabilitation, or accelerated progress.',
    full_description: 'One-on-one coaching for those who want maximum attention and customization. Ideal for specific goals, injury rehabilitation, or accelerated progress.',
    features: [
      'Dedicated 1:1 coaching sessions',
      'Fully customized programming',
      'Flexible scheduling',
      'Priority booking access',
      'Direct coach communication'
    ],
    price: '$5.99 biweekly membership, $65-$110 per 1 hr session',
    billing_frequency: 'per session',
    image_url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694b80b3d28da37df32ecb33/0d3da6853_unnamed1.jpg',
    popular: false,
    display_order: 2,
    cta_text: 'Start Now',
    cta_url: 'https://kinectmp.ca/clients/YGK-Lift%20Lab-1/plan/6132273789a6d431294e39be',
    registration_url: 'https://kinectmp.ca/clients/YGK-Lift%20Lab-1/plan/6132273789a6d431294e39be'
  }
];

export const DEFAULT_TESTIMONIALS = [
  { member_name: 'Wael', member_since: 'Member for 1+ year', quote: "Training here feels intentional. There's a reason behind everything.", video_url: 'https://www.youtube.com/watch?v=3niY9eYjJPc', type: 'video', display_order: 1, visible: true },
  { member_name: 'Patricia', member_since: 'LiftLab Member', quote: 'LiftLab has completely changed how I approach my health and fitness.', video_url: 'https://youtu.be/JH58TnhuToI?si=gnGNMFgOu0m0Kfnq', type: 'video', display_order: 2, visible: true },
  { member_name: 'Corinne', member_since: 'Member for 2 years', quote: 'The community here is unlike any gym I have been to. Everyone genuinely wants to see you succeed.', video_url: 'https://www.youtube.com/watch?v=3LbaxQIiiUQ', type: 'video', display_order: 3, visible: true },
  { member_name: 'Chris D', member_since: 'Member for 3+ years', quote: 'The structure and coaching have had a massive impact on my life outside the gym.', video_url: 'https://www.youtube.com/watch?v=4J5oo3pSXXw', type: 'video', display_order: 4, visible: true },
  { member_name: 'Natalie', member_since: 'LiftLab Member', quote: 'LiftLab gave me the tools and confidence to keep showing up.', video_url: 'https://youtube.com/shorts/0fKbPurumIY', type: 'video', aspect_ratio: '9/16', display_order: 5, visible: true },
  { member_name: 'Naomi & Corinne', member_since: 'LiftLab Members', quote: 'The coaching and community here make all the difference.', video_url: 'https://www.youtube.com/shorts/kb_wbzAS9Zw', type: 'video', aspect_ratio: '9/16', display_order: 6, visible: true }
];

export const DEFAULT_TEAM = [
  {
    first_name: 'Stephen',
    last_name: 'Radecki',
    slug: 'coach-1',
    title: 'Owner/Senior Coach',
    headshot_url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694b80b3d28da37df32ecb33/031025eb3_profilestephen.jpg',
    photos: ['https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694b80b3d28da37df32ecb33/8fad8d44f_stephen1.jpg'],
    bio: `You lack the timenergy to pursue the things in life that you care about - and don't even know you might\n\nMy task is to help you win it back through fitness.\n\nWe won't get there by chasing extremes or perfection, but through data-driven strength training, biomechanics and postural correction.\n\nWith me you'll gain the tools to become more conscious, capable, driven, formidable, and look good doing it.`,
    credentials: [
      'Diploma, Fitness and Health Promotion — St. Lawrence College',
      'Certified Personal Trainer — American College of Sports Medicine',
      'Certified Fitness Leader SILVER (Group Fitness) — Ontario Fitness Council',
      'Certified Glute Specialist — International Sports Sciences Association'
    ],
    instagram: 'coach.stephen.wrt',
    why_story_video_url: 'https://www.youtube.com/watch?v=6dVPks3ZBEQ',
    mission_video_url: 'https://www.youtube.com/watch?v=C6FtECaAIuk',
    display_order: 1
  },
  {
    first_name: 'Colin',
    last_name: 'Roberts',
    slug: 'coach-2',
    title: 'Senior Coach',
    headshot_url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694b80b3d28da37df32ecb33/547d5e4e4_profilecolin.jpg',
    photos: ['https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694b80b3d28da37df32ecb33/2aefb96a0_colinopt.jpg'],
    bio: `Senior Coach and Owner/Operator of Paradox Kinetics\n\nMy promise is simple: a bespoke training experience designed for aspirational people.\n\nIn many Eastern traditions, a "Way" signifies the integration of multiple practices into a harmonious lifestyle. This philosophy inspires my approach to coaching: I believe that having a fitness practice is a comprehensive Way of Training that deeply connects you with yourself and your potential. It's a powerful catalyst for personal growth and enhanced human agency.\n\nMy goal is to fully engage you in this Way. We'll approach your training with the focus and commitment as if your life depends on it – because, in many ways, it does. This isn't just about food and exercise; it's about building a sustainable approach to well-being that empowers you in every aspect of your agency.\n\nIt's time. Ignite your spirit, unleash your creativity and challenge your goals.`,
    credentials: ['Diploma, Fitness and Health Promotion — St. Lawrence College'],
    instagram: 'colin.roberts.7',
    why_story_video_url: 'https://www.youtube.com/watch?v=v96gi3kadls',
    mission_video_url: 'https://www.youtube.com/watch?v=5Uz3GoS9zl4',
    display_order: 2
  },
  {
    first_name: 'Ashley',
    last_name: 'MacDonald',
    slug: 'coach-3',
    title: 'Junior Coach',
    headshot_url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694b80b3d28da37df32ecb33/a2232562a_profileashM.jpg',
    photos: ['https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694b80b3d28da37df32ecb33/07bac34a1_ashoptimized.jpg'],
    bio: `Working out is hard, but never moving makes life a lot harder.\n\nI help a variety of people overcome common hurdles, to build healthy bodies and mentality, inside and outside of the gym!\n\nWith six years of experience coaching dozens of clients to get back in shape, let me be your guide to nourish your body and mind to become to strongest version of you yet!`,
    credentials: [
      'Diploma, Fitness and Health Promotion — St. Lawrence College',
      'Certified Fitness Leader: Gold (Personal Training / Spin / Group Fitness) — Ontario Fitness Council',
      'Certificate in General Arts and Sciences, Psychology — St. Lawrence College',
      'Mental Health Accessibility — Enabling Minds'
    ],
    instagram: 'a_macs_lifestyle',
    why_story_video_url: 'https://www.youtube.com/watch?v=rumoervg8Ec',
    mission_video_url: 'https://www.youtube.com/watch?v=V419iRu5IJo',
    display_order: 3
  },
  {
    first_name: 'Ashley',
    last_name: 'Howatt',
    slug: 'coach-4',
    title: 'Senior Coach',
    headshot_url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694b80b3d28da37df32ecb33/859995a8b_profileashH.jpg',
    photos: ['https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694b80b3d28da37df32ecb33/ef855e7e8_ashhoptimized.jpg'],
    bio: `I help active adults build strength, reduce pain, and improve long-term performance through a highly individualized, biomechanics-based approach.\n\nWhether you're a golfer looking to increase distance and protect your joints, a recreational athlete wanting to stay competitive, or a woman navigating chronic pain, fatigue, or midlife changes — my work begins with detailed posture, movement, and lifestyle assessments to understand how your structure, stress load, and recovery capacity are influencing your performance and health.\n\nFrom there, I design personalized programs that integrate corrective exercise, functional strength training, injury prevention, and holistic lifestyle coaching — including nutrition, recovery, breathwork, and nervous system regulation.\n\nMy approach supports:\n\n• Spinal and joint rehabilitation\n\n• Sport performance (in particular golf)\n\n• Women's health & midlife transition\n\n• Chronic pain & inflammation management\n\n• Sustainable strength & longevity`,
    credentials: [
      'CHEK Practitioner — CHEK Institute',
      'Holistic Lifestyle Coach — CHEK Institute',
      'Gold Performance Coach',
      'Personal Trainer',
      'BSc in Human Kinetics'
    ],
    instagram: 'h3o2training',
    display_order: 4
  },
  {
    first_name: 'Ian',
    last_name: 'Horne',
    slug: 'coach-5',
    title: 'New Talent',
    headshot_url: 'https://media.base44.com/images/public/694b80b3d28da37df32ecb33/e6d319a53_ianhorneweb.png',
    photos: ['https://media.base44.com/images/public/694b80b3d28da37df32ecb33/f25919a0c_IANWEBTRAININGPHOTO.png'],
    bio: `Let's get back to basics; focus on fundamental movement patterns and cultivate change.\n\nWith physical fitness, less is more. Attention to the fundamentals allows for the most efficient path to create change. If the goal is strength, weight-loss, bigger muscles, aging gracefully or a combination of it all, having a program and coach rooted in the fundamentals is the safest, most effective and most efficient way to obtain your goals.\n\nLet's keep it simple but significant. Create a program specific to your needs, focused on the basics to achieve your goals and desired results.`,
    credentials: [
      'Diploma, Fitness and Health Promotion — St. Lawrence College',
      'Certified Personal Trainer — Ontario Fitness Council',
      'Advanced Medical Care Assessment — ACP Paramedic',
      'Certified Elder Fitness Instructor — Ontario Fitness Council',
      'Combat Engineer — Canadian Armed Forces — Kandahar, Afghanistan 2010'
    ],
    instagram: '',
    why_story_video_url: 'https://youtube.com/shorts/mOERbPssfsE',
    mission_video_url: 'https://youtube.com/shorts/ck11Z5IhC_I',
    display_order: 5
  }
];

// Default fields of the consultation booking form.
export const DEFAULT_BOOKING_FIELDS = [
  { field_key: 'firstName', label: 'First Name', placeholder: 'John', type: 'text', required: true, visible: true, is_core: true, display_order: 1 },
  { field_key: 'lastName', label: 'Last Name', placeholder: 'Doe', type: 'text', required: true, visible: true, is_core: true, display_order: 2 },
  { field_key: 'clientEmail', label: 'Email', placeholder: 'john@example.com', type: 'email', required: true, visible: true, is_core: true, display_order: 3 },
  { field_key: 'clientPhone', label: 'Phone', placeholder: '(613) 555-0100', type: 'tel', required: true, visible: true, is_core: true, display_order: 4 },
  { field_key: 'notes', label: 'Notes / Additional Info', placeholder: "Goals, injuries, questions — anything you'd like us to know", type: 'textarea', required: false, visible: true, is_core: true, display_order: 5 }
];

// Rows of the Foundation membership comparison table on Start Now.
export const DEFAULT_FOUNDATION_ROWS = [
  { row_label: 'Weekly Rate', essential_value: '$89.99', gold_value: '$119.99', display_order: 1 },
  { row_label: 'Weekly Sessions', essential_value: '2', gold_value: 'Unlimited', display_order: 2 },
  { row_label: 'Progress Review', essential_value: '4 Months', gold_value: '4 Months', display_order: 3 },
  { row_label: 'Bring-A-Friend Pass', essential_value: '1/year', gold_value: '1/month', display_order: 4 },
  { row_label: 'Priority Booking', essential_value: '1 week', gold_value: '4 weeks', display_order: 5 },
  { row_label: 'Freezable', essential_value: '2 weeks', gold_value: '2 weeks', display_order: 6 }
];

// Schedule images on Start Now.
export const DEFAULT_SCHEDULES = [
  {
    label: 'Semi-Private+ (AM 1)',
    image_url: 'https://base44.app/api/apps/694b80b3d28da37df32ecb33/files/mp/public/694b80b3d28da37df32ecb33/2dc5f2dfd_sp-pm.png',
    alt_text: 'Semi-Private+ AM 1 weekly schedule',
    display_order: 1
  },
  {
    label: 'Semi-Private+ (AM 2)',
    image_url: 'https://base44.app/api/apps/694b80b3d28da37df32ecb33/files/mp/public/694b80b3d28da37df32ecb33/9509f6aad_sp-am2.png',
    alt_text: 'Semi-Private+ AM 2 weekly schedule',
    display_order: 2
  },
  {
    label: 'Semi-Private+ (PM)',
    image_url: 'https://base44.app/api/apps/694b80b3d28da37df32ecb33/files/mp/public/694b80b3d28da37df32ecb33/46a37cba1_sp-am1.png',
    alt_text: 'Semi-Private+ PM weekly schedule',
    display_order: 3
  }
];

export function parseTiers(service) {
  if (!service?.tiers_json) return [];
  try {
    const parsed = JSON.parse(service.tiers_json);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}