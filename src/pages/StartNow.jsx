import React from 'react';
import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import BookingCalendar from '@/components/booking/BookingCalendar';
import ScheduleSection from '@/components/schedule/ScheduleSection';
import OfferVideos from '@/components/schedule/OfferVideos';
import FoundationOffer from '@/components/schedule/FoundationOffer';
import SavingsTable from '@/components/schedule/SavingsTable';
import { Clock } from 'lucide-react';
import { useContent } from '@/hooks/useSiteContent';
import { CustomSections } from '@/components/site/PageSections';

export default function StartNow() {
  const { slug } = useParams();
  const isPromo = slug === 'promo';
  const { get } = useContent('StartNow');

  return (
    <div>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-zinc-950">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight mb-6 klavika-header leading-[1.05]">
              {get('sn-hero-title', 'Personal Training Designed For Real Life')}
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto">
              {get('sn-hero-desc', '')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-8 max-w-2xl mx-auto text-center">
              <p className="text-2xl md:text-3xl font-black uppercase tracking-tight text-black klavika-header mb-3">
                {get('sn-booking-title', 'Start Your Fitness Journey Today')}
              </p>
              <p className="text-sm font-bold uppercase tracking-[0.15em] text-blue-600">
                {get('sn-booking-subtitle', "We'll learn your goals and help choose the right path for you")}
              </p>
            </div>
            <BookingCalendar />

            <div className="mt-10 text-center">
              {isPromo ? (
                <div className="inline-block">
                  <p className="text-sm font-bold uppercase tracking-[0.15em] text-blue-600 mb-3">
                    Special Offer: 5mo for 4
                  </p>
                  <Link
                    to="/PromoOffer"
                    className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-wider px-8 py-4 transition-colors"
                  >
                    Skip the call, enroll now
                  </Link>
                </div>
              ) : (
                <a
                  href={get('sn-enroll-url', 'https://kinectmp.ca/clients/YGK-Lift%20Lab-1/plan/6ac46cf285d12ead3f7dbb3e')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setTimeout(() => window.location.href = '/Enrolled', 100)}
                  className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-wider px-8 py-4 transition-colors"
                >
                  {get('sn-enroll-text', 'Skip the call, enroll now & claim my free week')}
                </a>
              )}
            </div>

            <div className="mt-12 max-w-2xl mx-auto">
              <div className="bg-zinc-50 border border-zinc-200 p-6 text-center">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <h3 className="font-bold text-black uppercase tracking-wider text-sm">
                    {get('sn-hours-title', 'General Hours')}
                  </h3>
                </div>
                <div className="text-sm text-zinc-600 space-y-1">
                  <p>{get('sn-hours-1', 'Gym Hours: Monday to Sunday (Open 24 Hours)')}</p>
                  <p>{get('sn-hours-2', 'Training Session Hours: 5:30 am to 8:00 pm')}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Offer Videos + themed testimonials */}
      <OfferVideos />

      {/* Foundation offer */}
      <FoundationOffer />

      {/* Schedule */}
      <ScheduleSection />

      {/* Savings table */}
      <SavingsTable />

      <CustomSections pageId="StartNow" />
    </div>
  );
}