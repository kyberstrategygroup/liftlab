import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { FileText, Users, Dumbbell, Quote, Image as ImageIcon, Inbox, CalendarCheck, Globe } from 'lucide-react';

export default function OverviewPanel({ onNavigate }) {
  const { data: stats } = useQuery({
    queryKey: ['admin-overview'],
    queryFn: async () => {
      const [pages, published, services, team, testimonials, media, leads, bookings] = await Promise.all([
        base44.entities.SitePage.count(),
        base44.entities.SitePage.count({ status: 'published' }),
        base44.entities.Service.count(),
        base44.entities.Trainer.count(),
        base44.entities.Testimonial.count(),
        base44.entities.MediaAsset.count(),
        base44.entities.LeadSubmission.count(),
        base44.entities.Booking.count()
      ]);
      return { pages, published, services, team, testimonials, media, leads, bookings };
    }
  });

  const cards = [
    { label: 'Pages', value: stats?.pages, hint: `${stats?.published ?? 0} published`, icon: FileText, target: 'pages' },
    { label: 'Services', value: stats?.services, hint: 'Programs & pricing', icon: Dumbbell, target: 'services' },
    { label: 'Team members', value: stats?.team, hint: 'Coaches & bios', icon: Users, target: 'team' },
    { label: 'Testimonials', value: stats?.testimonials, hint: 'Member stories', icon: Quote, target: 'testimonials' },
    { label: 'Media files', value: stats?.media, hint: 'Images & video', icon: ImageIcon, target: 'media' },
    { label: 'Leads', value: stats?.leads, hint: 'Form submissions', icon: Inbox, target: 'forms' },
    { label: 'Bookings', value: stats?.bookings, hint: 'Consultations', icon: CalendarCheck, target: 'bookings' }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-black text-white uppercase tracking-tight">Dashboard Overview</h2>
        <p className="text-sm text-zinc-400 mt-1">
          Everything on liftlab.ca is editable here. Pick a section to start.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <button
            key={card.label}
            onClick={() => onNavigate(card.target)}
            className="text-left border border-zinc-800 bg-zinc-900/40 hover:border-blue-500 p-4 transition-colors"
          >
            <card.icon className="w-5 h-5 text-blue-500 mb-3" />
            <p className="text-3xl font-black text-white">{card.value ?? '—'}</p>
            <p className="text-xs uppercase tracking-wider text-zinc-400 mt-1">{card.label}</p>
            <p className="text-[11px] text-zinc-600 mt-1">{card.hint}</p>
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="border border-zinc-800 p-5">
          <h3 className="text-sm font-black text-white uppercase tracking-wider mb-3">Quick actions</h3>
          <div className="space-y-2">
            {[
              { label: 'Edit homepage content', target: 'pages' },
              { label: 'Change header menu', target: 'header' },
              { label: 'Update service pricing', target: 'services' },
              { label: 'Add a team member', target: 'team' }
            ].map((action) => (
              <button
                key={action.label}
                onClick={() => onNavigate(action.target)}
                className="w-full text-left text-sm text-zinc-300 hover:text-white border border-zinc-800 hover:border-blue-500 px-3 py-2"
              >
                {action.label}
              </button>
            ))}
          </div>
        </div>

        <div className="border border-zinc-800 p-5">
          <h3 className="text-sm font-black text-white uppercase tracking-wider mb-3">How publishing works</h3>
          <ul className="space-y-2 text-sm text-zinc-400">
            <li>• Page content is saved as a draft until you press Publish.</li>
            <li>• Header, footer and design changes go live as soon as you save.</li>
            <li>• Services, team and testimonials update everywhere they appear.</li>
            <li>• Hidden sections keep their settings and stop rendering.</li>
          </ul>
          <p className="text-xs text-zinc-600 mt-4 flex items-center gap-2">
            <Globe className="w-3.5 h-3.5" /> Live site: liftlab.ca
          </p>
        </div>
      </div>
    </div>
  );
}