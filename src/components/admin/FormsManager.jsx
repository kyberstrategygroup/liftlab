import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ExternalLink, Search } from 'lucide-react';
import BookingFormManager from '@/components/admin/BookingFormManager';

function SubmissionTable({ entity, sort = '-created_date' }) {
  const [search, setSearch] = useState('');
  const { data: rows = [], isLoading } = useQuery({
    queryKey: [entity, 'submissions'],
    queryFn: async () => {
      const page = await base44.entities[entity].list({ sort, limit: 200 });
      return page.items || [];
    }
  });

  const filtered = rows.filter((row) =>
    JSON.stringify(row).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-3">
      <div className="relative max-w-sm">
        <Search className="w-4 h-4 absolute left-3 top-3 text-zinc-500" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search submissions"
          className="pl-9 bg-zinc-900 border-zinc-700 text-white"
        />
      </div>
      {isLoading ? (
        <p className="text-sm text-zinc-500">Loading…</p>
      ) : filtered.length === 0 ? (
        <p className="text-sm text-zinc-500 border border-dashed border-zinc-800 p-8 text-center">No submissions yet.</p>
      ) : (
        <div className="border border-zinc-800 divide-y divide-zinc-800">
          {filtered.map((row) => (
            <div key={row.id} className="p-3 grid sm:grid-cols-4 gap-2 text-sm">
              <div>
                <p className="text-white font-bold">{row.name || row.client_name || row.member_name || '—'}</p>
                <p className="text-xs text-zinc-500">{row.email || row.client_email || '—'}</p>
              </div>
              <div className="text-xs text-zinc-400">
                <p>{row.phone || row.client_phone || '—'}</p>
                <p>{row.source_page || row.service_type || ''}</p>
              </div>
              <div className="text-xs text-zinc-400 sm:col-span-2">
                <p className="truncate">{row.commitment || row.notes || row.appointment_date || ''}</p>
                <p className="text-zinc-600">
                  {row.created_date ? new Date(row.created_date).toLocaleString() : ''}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function FormsManager({ onNavigate }) {
  const [tab, setTab] = useState('leads');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-black text-white uppercase tracking-tight">Forms & Lead Management</h2>
        <p className="text-sm text-zinc-400 mt-1 max-w-2xl">
          Every submission from the site, and where to edit each form's content.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div className="border border-zinc-800 p-4">
          <p className="text-sm font-bold text-white">Start Now booking form</p>
          <p className="text-xs text-zinc-500 mt-1">Consultation details, availability and confirmation emails.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="link" className="px-0 text-blue-400" onClick={() => setTab('booking-form')}>
              Edit form fields
            </Button>
            <Button variant="link" className="px-0 text-blue-400" onClick={() => onNavigate('pages')}>
              Edit page content <ExternalLink className="w-3.5 h-3.5 ml-1" />
            </Button>
          </div>
        </div>
        <div className="border border-zinc-800 p-4">
          <p className="text-sm font-bold text-white">8-Week Challenge application</p>
          <p className="text-xs text-zinc-500 mt-1">Headline, description and notification recipients.</p>
          <Button variant="link" className="px-0 text-blue-400" onClick={() => onNavigate('pages')}>
            Edit page content <ExternalLink className="w-3.5 h-3.5 ml-1" />
          </Button>
        </div>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="bg-zinc-900 border border-zinc-800">
          <TabsTrigger value="leads" className="data-[state=active]:bg-blue-600">Leads</TabsTrigger>
          <TabsTrigger value="bookings" className="data-[state=active]:bg-blue-600">Bookings</TabsTrigger>
          <TabsTrigger value="booking-form" className="data-[state=active]:bg-blue-600">Booking form</TabsTrigger>
        </TabsList>
        <TabsContent value="leads" className="pt-4">
          <SubmissionTable entity="LeadSubmission" />
        </TabsContent>
        <TabsContent value="bookings" className="pt-4">
          <SubmissionTable entity="Booking" />
        </TabsContent>
        <TabsContent value="booking-form" className="pt-4">
          <BookingFormManager />
        </TabsContent>
      </Tabs>
    </div>
  );
}