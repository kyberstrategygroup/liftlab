import React from 'react';
import { motion } from 'framer-motion';
import { useCollection, useContent } from '@/hooks/useSiteContent';
import { DEFAULT_SCHEDULES } from '@/lib/siteContent';

export default function ScheduleSection() {
  const { get } = useContent('StartNow');
  const { data: blocks = [] } = useCollection('ScheduleBlock');

  const schedules = (blocks.length ? blocks : DEFAULT_SCHEDULES).filter((block) => block.visible !== false);

  if (schedules.length === 0) return null;

  return (
    <section className="py-16 md:py-24 bg-zinc-950">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-400 mb-4">
            {get('sn-schedule-eyebrow', 'Weekly Schedule')}
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight klavika-header">
            {get('sn-schedule-title', 'Semi-Private+ Schedule')}
          </h2>
        </motion.div>

        <div className="space-y-8 max-w-4xl mx-auto">
          {schedules.map((schedule, index) => (
            <motion.div
              key={schedule.id || schedule.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white"
            >
              <img
                src={schedule.image_url}
                alt={schedule.alt_text || schedule.label}
                className="w-full h-auto block"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}