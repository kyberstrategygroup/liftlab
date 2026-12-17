import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import {
  getPageDefinition,
  DEFAULT_HEADER,
  DEFAULT_FOOTER,
  DEFAULT_DESIGN,
  DEFAULT_SEO,
  DEFAULT_SITE
} from '@/lib/siteContent';

export const SETTING_DEFAULTS = {
  header: DEFAULT_HEADER,
  footer: DEFAULT_FOOTER,
  design: DEFAULT_DESIGN,
  seo: DEFAULT_SEO,
  site: DEFAULT_SITE
};

/**
 * All published editable content, keyed by "pageId:key".
 */
export function useAllContent() {
  return useQuery({
    queryKey: ['site-content'],
    queryFn: async () => {
      const page = await base44.entities.EditableContent.list({ sort: 'created_date', limit: 1000 });
      return page.items || [];
    },
    staleTime: 1000 * 30
  });
}

/**
 * Editable content for one page. Draft values are never rendered publicly.
 */
export function useContent(pageId) {
  const { data: rows = [], isLoading } = useAllContent();

  return useMemo(() => {
    const map = {};
    rows.forEach((row) => {
      if (row.page_id === pageId) map[row.component_id] = row;
    });
    const get = (key, fallback) => {
      const row = map[key];
      if (!row) return fallback;
      if (row.status === 'draft') return fallback;
      const value = row.content_value;
      return value === undefined || value === null || value === '' ? fallback : value;
    };
    return { get, rows: Object.values(map), isLoading };
  }, [rows, pageId, isLoading]);
}

/**
 * Section order + visibility for a page, merged with custom sections.
 */
export function useSections(pageId) {
  const definition = getPageDefinition(pageId);
  const { data: records = [] } = useQuery({
    queryKey: ['page-sections', pageId],
    queryFn: async () => {
      const page = await base44.entities.PageSection.filter({ page_id: pageId }, { sort: 'display_order', limit: 200 });
      return page.items || [];
    },
    staleTime: 1000 * 30
  });

  return useMemo(() => {
    const builtIns = (definition?.sections || []).map((section, index) => {
      const record = records.find((r) => r.section_key === section.id && !r.is_custom);
      return {
        key: section.id,
        label: record?.label || section.label,
        order: record?.display_order ?? index + 1,
        hidden: record?.hidden === true || record?.status === 'draft',
        custom: false
      };
    });
    const customs = records
      .filter((r) => r.is_custom)
      .filter((r) => r.status !== 'draft')
      .filter((r) => !r.hidden)
      .map((r) => ({ key: r.section_key, label: r.label, order: r.display_order ?? 99, hidden: false, custom: true, data: r }));
    return [...builtIns, ...customs].sort((a, b) => a.order - b.order);
  }, [definition, records]);
}

export function useSectionHidden(pageId, sectionKey) {
  const sections = useSections(pageId);
  const section = sections.find((s) => s.key === sectionKey);
  return section ? section.hidden : false;
}

/**
 * Returns a function telling whether a section is hidden on the public site.
 */
export function useSectionVisibility(pageId) {
  const sections = useSections(pageId);
  return (sectionKey) => {
    const section = sections.find((s) => s.key === sectionKey);
    return section ? section.hidden : false;
  };
}

/**
 * Global settings group (header / footer / design / seo / site).
 */
export function useSettings(group) {
  const { data } = useQuery({
    queryKey: ['site-settings', group],
    queryFn: async () => {
      const rows = await base44.entities.SiteSetting.filter({ key: group }, { limit: 1 });
      const record = (rows.items || [])[0];
      if (!record) return null;
      try {
        return JSON.parse(record.value);
      } catch {
        return null;
      }
    },
    staleTime: 1000 * 30
  });
  return { ...SETTING_DEFAULTS[group], ...(data || {}) };
}

/**
 * Published site pages (metadata, SEO, status).
 */
export function useSitePages() {
  return useQuery({
    queryKey: ['site-pages'],
    queryFn: async () => {
      const page = await base44.entities.SitePage.list({ sort: 'display_order', limit: 200 });
      return page.items || [];
    },
    staleTime: 1000 * 30
  });
}

export function useSitePage(pageId) {
  const { data: pages = [] } = useSitePages();
  return pages.find((p) => p.page_id === pageId) || null;
}

export function useNavigation(location = 'header') {
  return useQuery({
    queryKey: ['navigation', location],
    queryFn: async () => {
      const page = await base44.entities.NavigationItem.filter(
        { location, visible: true },
        { sort: 'display_order', limit: 100 }
      );
      return page.items || [];
    },
    staleTime: 1000 * 30
  });
}

export function useCollection(entity, query = {}, sort = 'display_order') {
  return useQuery({
    queryKey: [entity, JSON.stringify(query), sort],
    queryFn: async () => {
      const page = await base44.entities[entity].filter(query, { sort, limit: 200 });
      return page.items || [];
    },
    staleTime: 1000 * 30
  });
}