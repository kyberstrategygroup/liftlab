import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { X } from 'lucide-react';

function isEligible(campaign, pathname) {
  if (!campaign.active) return false;
  const today = new Date().toISOString().slice(0, 10);
  if (campaign.start_date && today < campaign.start_date) return false;
  if (campaign.end_date && today > campaign.end_date) return false;
  const pages = Array.isArray(campaign.pages) ? campaign.pages.filter(Boolean) : [];
  if (pages.length && !pages.includes(pathname)) return false;
  const mobile = window.innerWidth < 768;
  if (mobile && campaign.show_mobile === false) return false;
  if (!mobile && campaign.show_desktop === false) return false;
  if (campaign.frequency === 'session_once' && sessionStorage.getItem(`popup-${campaign.id}`)) return false;
  if (campaign.frequency === 'day_once' && localStorage.getItem(`popup-day-${campaign.id}`) === today) return false;
  return true;
}

export default function PopupRenderer() {
  const { pathname } = useLocation();
  const [active, setActive] = useState(null);

  const { data: campaigns = [] } = useQuery({
    queryKey: ['popup-campaigns'],
    queryFn: async () => {
      const page = await base44.entities.PopupCampaign.filter({ active: true }, { sort: 'display_order', limit: 20 });
      return page.items || [];
    },
    staleTime: 1000 * 60
  });

  useEffect(() => {
    const campaign = campaigns.find((c) => isEligible(c, pathname));
    if (!campaign) return;
    let cancelled = false;
    const show = () => {
      if (cancelled) return;
      setActive(campaign);
      sessionStorage.setItem(`popup-${campaign.id}`, '1');
      localStorage.setItem(`popup-day-${campaign.id}`, new Date().toISOString().slice(0, 10));
    };
    if (campaign.exit_intent) {
      const handler = (event) => {
        if (event.clientY <= 0) show();
      };
      document.addEventListener('mouseleave', handler);
      return () => {
        cancelled = true;
        document.removeEventListener('mouseleave', handler);
      };
    }
    const timer = setTimeout(show, Math.max(campaign.delay_seconds ?? 3, 0) * 1000);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [campaigns, pathname]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70">
      <div
        className="relative w-full max-w-lg overflow-hidden"
        style={{ backgroundColor: active.bg_color || '#0a0a0a', color: active.text_color || '#ffffff' }}
      >
        <button
          onClick={() => setActive(null)}
          className="absolute top-3 right-3 z-10 text-white/70 hover:text-white"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>
        {active.image_url && <img src={active.image_url} alt="" className="w-full max-h-64 object-cover" />}
        {active.video_url && (
          <div className="aspect-video">
            <iframe src={active.video_url} title={active.title} className="w-full h-full" allowFullScreen />
          </div>
        )}
        <div className="p-6 text-center">
          <h3 className="text-2xl font-black uppercase tracking-tight mb-2">{active.title}</h3>
          {active.description && <p className="text-sm opacity-80 mb-4">{active.description}</p>}
          {active.offer_text && (
            <p className="text-xs font-bold uppercase tracking-[0.2em] mb-4" style={{ color: 'var(--brand-accent, #3b82f6)' }}>
              {active.offer_text}
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-2 justify-center">
            {active.button_text && (
              <Link
                to={active.button_url || '/StartNow'}
                onClick={() => setActive(null)}
                className="px-6 py-3 text-white text-xs font-bold uppercase tracking-wider"
                style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
              >
                {active.button_text}
              </Link>
            )}
            {active.secondary_button_text && (
              <button
                onClick={() => setActive(null)}
                className="px-6 py-3 text-xs font-bold uppercase tracking-wider border border-white/40"
              >
                {active.secondary_button_text}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}