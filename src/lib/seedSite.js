import { base44 } from '@/api/base44Client';
import {
  CONTENT_PAGES,
  DEFAULT_HEADER,
  DEFAULT_FOOTER,
  DEFAULT_DESIGN,
  DEFAULT_SEO,
  DEFAULT_SITE,
  DEFAULT_HEADER_NAV,
  DEFAULT_FOOTER_NAV,
  DEFAULT_SERVICES,
  DEFAULT_TESTIMONIALS,
  DEFAULT_TEAM,
  DEFAULT_BOOKING_FIELDS,
  DEFAULT_FOUNDATION_ROWS,
  DEFAULT_SCHEDULES
} from '@/lib/siteContent';

const SETTING_GROUPS = {
  header: { label: 'Header & Navigation', defaults: DEFAULT_HEADER },
  footer: { label: 'Footer', defaults: DEFAULT_FOOTER },
  design: { label: 'Website Design & Branding', defaults: DEFAULT_DESIGN },
  seo: { label: 'SEO', defaults: DEFAULT_SEO },
  site: { label: 'Website Settings', defaults: DEFAULT_SITE }
};

async function hasAny(entity) {
  const page = await base44.entities[entity].list({ limit: 1 });
  return (page.items || []).length > 0;
}

/**
 * Seeds every content entity from the current live website content.
 * Safe to run repeatedly: only creates what is missing.
 */
export async function ensureSiteContent() {
  const created = { settings: 0, pages: 0, nav: 0, services: 0, testimonials: 0, team: 0 };

  for (const [key, config] of Object.entries(SETTING_GROUPS)) {
    const existing = await base44.entities.SiteSetting.filter({ key }, { limit: 1 });
    if (!(existing.items || []).length) {
      await base44.entities.SiteSetting.create({
        key,
        label: config.label,
        value: JSON.stringify(config.defaults)
      });
      created.settings += 1;
    }
  }

  const pages = await base44.entities.SitePage.list({ limit: 200 });
  const knownPageIds = new Set((pages.items || []).map((p) => p.page_id));
  const missingPages = CONTENT_PAGES.filter((p) => !knownPageIds.has(p.id)).map((p) => ({
    name: p.name,
    page_id: p.id,
    slug: p.slug,
    parent_slug: p.parent || '',
    title: p.name,
    status: 'published',
    show_in_nav: true,
    display_order: p.order,
    page_type: 'built_in',
    is_system: true
  }));
  if (missingPages.length) {
    await base44.entities.SitePage.bulkCreate(missingPages);
    created.pages = missingPages.length;
  }

  const headerNav = await base44.entities.NavigationItem.filter({ location: 'header' }, { limit: 1 });
  if (!(headerNav.items || []).length) {
    await base44.entities.NavigationItem.bulkCreate(DEFAULT_HEADER_NAV.map((item) => ({ ...item, visible: true })));
    created.nav += DEFAULT_HEADER_NAV.length;
  }
  const footerNav = await base44.entities.NavigationItem.filter({ location: 'footer' }, { limit: 1 });
  if (!(footerNav.items || []).length) {
    await base44.entities.NavigationItem.bulkCreate(DEFAULT_FOOTER_NAV.map((item) => ({ ...item, visible: true })));
    created.nav += DEFAULT_FOOTER_NAV.length;
  }

  if (!(await hasAny('Service'))) {
    await base44.entities.Service.bulkCreate(DEFAULT_SERVICES.map((s) => ({ ...s, status: 'published' })));
    created.services = DEFAULT_SERVICES.length;
  }

  if (!(await hasAny('Testimonial'))) {
    await base44.entities.Testimonial.bulkCreate(DEFAULT_TESTIMONIALS);
    created.testimonials = DEFAULT_TESTIMONIALS.length;
  }

  if (!(await hasAny('Trainer'))) {
    await base44.entities.Trainer.bulkCreate(DEFAULT_TEAM.map((t) => ({ ...t, active: true })));
    created.team = DEFAULT_TEAM.length;
  }

  if (!(await hasAny('BookingFormField'))) {
    await base44.entities.BookingFormField.bulkCreate(
      DEFAULT_BOOKING_FIELDS.map((f) => ({ ...f, form_key: 'booking' }))
    );
  }

  if (!(await hasAny('PlanRow'))) {
    await base44.entities.PlanRow.bulkCreate(
      DEFAULT_FOUNDATION_ROWS.map((r) => ({ ...r, table_key: 'foundation', visible: true }))
    );
  }

  if (!(await hasAny('ScheduleBlock'))) {
    await base44.entities.ScheduleBlock.bulkCreate(DEFAULT_SCHEDULES.map((s) => ({ ...s, visible: true })));
  }

  return created;
}