import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import VideoEmbed from '@/components/ui/VideoEmbed';
import CTAButton from '@/components/ui/CTAButton';
import { ArrowLeft, Instagram, Linkedin, Award, User } from 'lucide-react';
import { useCollection } from '@/hooks/useSiteContent';
import { DEFAULT_TEAM } from '@/lib/siteContent';

const CORE_ORDER = ['coach-1', 'coach-2', 'coach-3', 'coach-4', 'coach-5'];

const fullName = (coach) => [coach.first_name, coach.last_name].filter(Boolean).join(' ');

const normalizeBio = (bio = '') => String(bio).replace(/\\n/g, '\n');

const parseCredential = (credential) => {
  if (typeof credential !== 'string') {
    return {
      name: credential?.name || '',
      location: credential?.location || '',
      detail: credential?.detail || ''
    };
  }
  const [name, location, detail] = credential.split(' — ');
  return { name, location: location || '', detail: detail || '' };
};

function resolveCoach(coaches, key) {
  if (!key) return coaches[0] || null;
  const direct = coaches.find((c) => c.slug === key || c.id === key);
  if (direct) return direct;
  const legacyIndex = CORE_ORDER.indexOf(key);
  return legacyIndex >= 0 ? coaches[legacyIndex] || null : null;
}

export default function TrainerDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const trainerId = urlParams.get('id') || '';
  const { data: coaches = [], isLoading } = useCollection('Trainer', { active: true });

  const list = coaches.length ? coaches : DEFAULT_TEAM;
  const trainer = resolveCoach(list, trainerId);

  if (isLoading) {
    return (
      <div className="pt-40 pb-32 bg-zinc-950 min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-zinc-700 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  if (!trainer) {
    return (
      <div className="pt-40 pb-32 bg-zinc-950 min-h-screen">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-4 klavika-header">
            Coach Not Found
          </h1>
          <p className="text-zinc-400 mb-8">This profile is no longer available.</p>
          <Link
            to={createPageUrl('Team')}
            className="inline-flex items-center gap-2 text-white border border-zinc-700 hover:border-white px-6 py-3 text-sm uppercase tracking-wider transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Team
          </Link>
        </div>
      </div>
    );
  }

  const portrait = trainer.photos?.[0] || trainer.headshot_url;
  const name = fullName(trainer);
  const credentials = (trainer.credentials || []).map(parseCredential);
  const instagramUrl = trainer.instagram
    ? trainer.instagram.startsWith('http')
      ? trainer.instagram
      : `https://instagram.com/${trainer.instagram}`
    : '';

  return (
    <div>
      {/* Hero */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 bg-zinc-950">
        <div className="container mx-auto px-6">
          {/* Back Link */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8"
          >
            <Link
              to={createPageUrl('Team')}
              className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm uppercase tracking-wider"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Team
            </Link>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative overflow-hidden mb-2 flex justify-center items-center bg-zinc-950">
                {portrait ? (
                  <img src={portrait} alt={name} className="w-3/4" />
                ) : (
                  <div className="w-3/4 aspect-[3/4] flex items-center justify-center bg-zinc-200">
                    <User className="w-24 h-24 text-zinc-400" />
                  </div>
                )}
              </div>
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {trainer.title && (
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-400 mb-2">
                  {trainer.title}
                </p>
              )}
              <h1 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tight mb-6 klavika-header">
                {name}
              </h1>

              {trainer.bio && (
                <div className="prose prose-invert prose-lg max-w-none mb-8">
                  {normalizeBio(trainer.bio)
                    .split(/\n\s*\n/)
                    .filter(Boolean)
                    .map((paragraph, index) => (
                      <p key={index} className="text-zinc-300 mt-4">
                        {paragraph}
                      </p>
                    ))}
                </div>
              )}

              {/* Credentials */}
              {credentials.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
                    <Award className="w-4 h-4 text-blue-400" />
                    Credentials
                  </h3>
                  <ul className="space-y-3">
                    {credentials.map((credential, index) => (
                      <li key={index} className="text-zinc-400 text-sm">
                        <div>{credential.name}</div>
                        {credential.location && <div className="text-zinc-500">{credential.location}</div>}
                        {credential.detail && <div className="text-zinc-500">{credential.detail}</div>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Social */}
              <div className="flex gap-3">
                {instagramUrl && (
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-zinc-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
                    aria-label={`${name} on Instagram`}
                  >
                    <Instagram className="w-5 h-5 text-white" />
                  </a>
                )}
                {trainer.linkedin && (
                  <a
                    href={trainer.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-zinc-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
                    aria-label={`${name} on LinkedIn`}
                  >
                    <Linkedin className="w-5 h-5 text-white" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Videos */}
      {(trainer.why_story_video_url || trainer.mission_video_url) && (
        <section className="py-24 md:py-32 bg-white">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Why Story */}
              {trainer.why_story_video_url && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600 mb-3">
                    My Story
                  </h3>
                  <h2 className="text-2xl font-black text-black uppercase tracking-tight mb-6">
                    Why I Coach
                  </h2>
                  <VideoEmbed
                    url={trainer.why_story_video_url}
                    title={`${name} - Why I Coach`}
                    className="shadow-xl"
                  />
                </motion.div>
              )}

              {/* Mission */}
              {trainer.mission_video_url && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600 mb-3">
                    My Approach
                  </h3>
                  <h2 className="text-2xl font-black text-black uppercase tracking-tight mb-6">
                    Mission Statement
                  </h2>
                  <VideoEmbed
                    url={trainer.mission_video_url}
                    title={`${name} - Mission Statement`}
                    className="shadow-xl"
                  />
                </motion.div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 bg-zinc-950">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-4">
              Train With {trainer.first_name}
            </h2>
            <p className="text-zinc-400 mb-8 max-w-xl mx-auto">
              Book a consultation to discuss your goals and find the right training program.
            </p>
            {trainer.booking_url ? (
              <a
                href={trainer.booking_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-wider px-8 py-4 transition-colors"
              >
                Schedule Consult
              </a>
            ) : (
              <CTAButton to="StartNow" variant="primary" size="large">
                Schedule Consult
              </CTAButton>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}