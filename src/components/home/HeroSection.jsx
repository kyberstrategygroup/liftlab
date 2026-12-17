import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useContent } from '@/hooks/useSiteContent';

function videoId(url) {
  const match = String(url || '').match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
  return match ? match[1] : url;
}

export default function HeroSection({ onOpenChallenge }) {
  const { get } = useContent('Home');
  const id = videoId(get('hero-video', 'https://www.youtube.com/watch?v=RMXYvhU__DE'));

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10" />
        {id && (
          <iframe
            src={`https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1`}
            allow="autoplay; fullscreen"
            className="absolute pointer-events-none"
            style={{
              top: '50%',
              left: '50%',
              width: '177.77vh',
              height: '56.25vw',
              minWidth: '100vw',
              minHeight: '100vh',
              transform: 'translate(-50%, -55%) scale(1.1)',
              border: 'none'
            }}
          />
        )}
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="mb-6 md:mb-8">
            <img
              src={get('hero-logo', 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694b80b3d28da37df32ecb33/c7e7092e7_LL-40-dark-bckgrnd.png')}
              alt="LiftLab Logo"
              className="h-24 sm:h-32 md:h-40 w-auto mx-auto"
            />
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tight mb-4 md:mb-6 klavika-header px-4 leading-[0.95]">
            <span className="text-blue-500 block">{get('hero-line-1', 'Personal Training')}</span>
            <span className="text-white block">{get('hero-line-2', 'In Kingston')}</span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-zinc-300 max-w-2xl mx-auto mb-8 md:mb-10 font-light px-4">
            {get('hero-subtitle', '')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to={get('hero-cta1-link', '/StartNow')}
              className="inline-flex items-center justify-center px-8 py-4 text-white text-sm font-bold uppercase tracking-wider"
              style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
            >
              {get('hero-cta1-text', 'Get Started Now')}
            </Link>
            <Link
              to={get('hero-cta2-link', '/Team')}
              className="inline-flex items-center justify-center px-8 py-4 text-sm font-bold uppercase tracking-wider border-2 border-white text-white hover:bg-white hover:text-black transition-colors"
            >
              {get('hero-cta2-text', 'Meet The Coaches')}
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white/50 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}