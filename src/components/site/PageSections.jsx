import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSections } from '@/hooks/useSiteContent';

const spacingClass = { sm: 'py-10', md: 'py-16 md:py-20', lg: 'py-24 md:py-32' };
const alignClass = { left: 'text-left items-start', center: 'text-center items-center', right: 'text-right items-end' };

function CustomSection({ section }) {
  const spacing = spacingClass[section.spacing || 'md'];
  const align = alignClass[section.align || 'center'];
  const style = {
    backgroundColor: section.background_color || undefined,
    color: section.text_color || undefined
  };

  if (section.section_type === 'divider') {
    return (
      <div className="container mx-auto px-6">
        <hr className="border-t border-zinc-300" />
      </div>
    );
  }
  if (section.section_type === 'spacer') {
    return <div className="h-16 md:h-24" />;
  }

  return (
    <section
      className={`${spacing} ${section.hide_desktop ? 'lg:hidden' : ''} ${section.hide_mobile ? 'hidden lg:block' : ''}`}
      style={style}
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`flex flex-col ${align} gap-4`}
        >
          {section.subheading && (
            <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--brand-primary, #2563eb)' }}>
              {section.subheading}
            </p>
          )}
          {section.heading && (
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight klavika-header">{section.heading}</h2>
          )}
          {section.image_url && (
            <img src={section.image_url} alt={section.heading || ''} className="w-full max-w-3xl object-cover" />
          )}
          {section.video_url && (
            <div className="w-full max-w-3xl aspect-video">
              <iframe src={section.video_url} title={section.heading || 'Video'} className="w-full h-full" allowFullScreen />
            </div>
          )}
          {section.body && (
            <p className="max-w-3xl whitespace-pre-line leading-relaxed opacity-90">{section.body}</p>
          )}
          {Array.isArray(section.items) && section.items.length > 0 && (
            <ul className={`max-w-3xl grid gap-2 ${section.columns > 1 ? 'sm:grid-cols-2' : ''}`}>
              {section.items.map((item, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span style={{ color: 'var(--brand-primary, #2563eb)' }}>•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
          {(section.button_text || section.secondary_button_text) && (
            <div className="flex flex-wrap gap-3 mt-2">
              {section.button_text && (
                <Link
                  to={section.button_url || '/StartNow'}
                  className="px-6 py-3 text-white text-xs font-bold uppercase tracking-wider"
                  style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
                >
                  {section.button_text}
                </Link>
              )}
              {section.secondary_button_text && (
                <Link
                  to={section.secondary_button_url || '/'}
                  className="px-6 py-3 text-xs font-bold uppercase tracking-wider border border-current"
                >
                  {section.secondary_button_text}
                </Link>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

/** Renders the sections an admin added from the dashboard. */
export function CustomSections({ pageId }) {
  const sections = useSections(pageId);
  return (
    <>
      {sections
        .filter((section) => section.custom && section.data)
        .map((section) => (
          <CustomSection key={section.key} section={section.data} />
        ))}
    </>
  );
}

/** Renders built-in sections in the order and visibility set in the dashboard. */
export default function OrderedSections({ pageId, registry }) {
  const sections = useSections(pageId);
  return (
    <>
      {sections
        .filter((section) => !section.custom && !section.hidden)
        .map((section) => (
          <React.Fragment key={section.key}>{registry[section.key] || null}</React.Fragment>
        ))}
    </>
  );
}