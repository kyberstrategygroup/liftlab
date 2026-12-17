import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSettings, useSitePages } from '@/hooks/useSiteContent';

function setMeta(attribute, key, content) {
  if (!content) return;
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setLink(rel, href) {
  if (!href) return;
  let tag = document.head.querySelector(`link[rel="${rel}"]`);
  if (!tag) {
    tag = document.createElement('link');
    tag.setAttribute('rel', rel);
    document.head.appendChild(tag);
  }
  tag.setAttribute('href', href);
}

/**
 * Applies the SEO settings (global + per page) and handles URL redirects.
 */
export default function SeoHead({ pageName }) {
  const seo = useSettings('seo');
  const { data: pages = [] } = useSitePages();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const page = pages.find((p) => p.page_id === pageName);

  // Redirects from old URLs
  useEffect(() => {
    const match = pages.find((p) => p.redirect_from && p.redirect_from === pathname);
    if (!match) return;
    const target = match.page_type === 'custom' ? `/p/${(match.slug || '').replace(/^\//, '')}` : match.slug;
    if (target && target !== pathname) navigate(target, { replace: true });
  }, [pages, pathname, navigate]);

  // Titles, descriptions and social tags
  useEffect(() => {
    const title = page?.seo_title || (page?.name ? seo.title_template.replace('{page}', page.name) : seo.site_title);
    const description = page?.seo_description || seo.meta_description;
    const image = page?.og_image || seo.og_image;
    const canonical = page?.canonical_url || (seo.canonical_base ? `${seo.canonical_base}${pathname === '/' ? '' : pathname}` : '');

    if (title) document.title = title;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:image', image);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:url', canonical);
    setMeta('name', 'twitter:card', image ? 'summary_large_image' : 'summary');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', image);
    if (seo.twitter_handle) setMeta('name', 'twitter:site', seo.twitter_handle);
    setMeta('name', 'robots', seo.index_site === false || page?.no_index ? 'noindex, nofollow' : 'index, follow');
    setLink('canonical', canonical);
  }, [page, seo, pathname]);

  return null;
}