import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import VideoEmbed from '@/components/ui/VideoEmbed';
import { useContent } from '@/hooks/useSiteContent';

export default function SoloMembershipsSection() {
  const { get } = useContent('Home');

  return (
    <section className="py-24 md:py-32 bg-zinc-950">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading
            subtitle={get('training-subtitle', 'Training Options')}
            title={get('training-title', 'How You Can Train')}
            dark={true}
            className="mb-16"
          />
        </motion.div>

        {/* Text-Based Training Options */}
        <div className="grid md:grid-cols-2 gap-8 mb-16 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-zinc-900 border-2 border-blue-600 p-8"
          >
            <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-4">
              {get('training-1-title', 'Semi-Private+')}
            </h3>
            <p className="text-zinc-300 leading-relaxed">{get('training-1-desc', '')}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-zinc-900 border-2 border-zinc-800 p-8"
          >
            <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-4">
              {get('training-2-title', 'Private Training')}
            </h3>
            <p className="text-zinc-300 leading-relaxed">{get('training-2-desc', '')}</p>
          </motion.div>
        </div>

        {/* Video Content */}
        <div className="max-w-2xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-zinc-900 overflow-hidden">
              <VideoEmbed url={get('training-video', 'https://www.youtube.com/watch?v=l5En9KuB2Nw')} title="Training" />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link
            to={get('training-cta-link', '/Services')}
            className="inline-flex items-center justify-center px-8 py-4 text-white font-bold uppercase tracking-wider"
            style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
          >
            {get('training-cta-text', 'View All Services')}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}