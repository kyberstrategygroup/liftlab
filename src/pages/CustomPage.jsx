import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { CustomSections } from '@/components/site/PageSections';
import PageNotFound from '@/lib/PageNotFound';

export default function CustomPage() {
  const { slug } = useParams();

  const { data: page, isLoading } = useQuery({
    queryKey: ['custom-page', slug],
    queryFn: async () => {
      const rows = await base44.entities.SitePage.filter({ slug: `/${slug}` }, { limit: 1 });
      return (rows.items || [])[0] || null;
    }
  });

  const missing = !isLoading && !page;

  useEffect(() => {
    if (!missing) return;
    const meta = document.createElement('meta');
    meta.name = 'prerender-status-code';
    meta.content = '404';
    document.head.appendChild(meta);
    return () => document.head.removeChild(meta);
  }, [missing]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-zinc-700 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  if (missing) return <PageNotFound />;

  return (
    <div>
      <section className="pt-32 pb-12 md:pt-40 md:pb-16 bg-zinc-950">
        <div className="container mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight mb-4 klavika-header">
              {page.title || page.name}
            </h1>
            {page.subtitle && <p className="text-lg text-zinc-400 max-w-2xl mx-auto">{page.subtitle}</p>}
          </motion.div>
        </div>
      </section>

      <CustomSections pageId={page.page_id} />
    </div>
  );
}