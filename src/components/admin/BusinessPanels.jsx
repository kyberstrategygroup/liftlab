import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

function ListPanel({ title, description, entity, sort, columns }) {
  const [search, setSearch] = useState('');
  const { data: rows = [], isLoading } = useQuery({
    queryKey: [entity, 'panel'],
    queryFn: async () => {
      const page = await base44.entities[entity].list({ sort, limit: 200 });
      return page.items || [];
    }
  });

  const filtered = rows.filter((row) => JSON.stringify(row).toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-black text-white uppercase tracking-tight">{title}</h2>
        <p className="text-sm text-zinc-400 mt-1">{description}</p>
      </div>
      <div className="relative max-w-sm">
        <Search className="w-4 h-4 absolute left-3 top-3 text-zinc-500" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search"
          className="pl-9 bg-zinc-900 border-zinc-700 text-white"
        />
      </div>
      {isLoading ? (
        <p className="text-sm text-zinc-500">Loading…</p>
      ) : filtered.length === 0 ? (
        <p className="text-sm text-zinc-500 border border-dashed border-zinc-800 p-8 text-center">Nothing here yet.</p>
      ) : (
        <div className="border border-zinc-800 divide-y divide-zinc-800">
          {filtered.map((row) => (
            <div key={row.id} className="grid sm:grid-cols-4 gap-2 p-3 text-sm">
              {columns.map((column) => (
                <div key={column.key} className={column.wide ? 'sm:col-span-2' : ''}>
                  <p className="text-[10px] uppercase tracking-wider text-zinc-600">{column.label}</p>
                  <p className="text-zinc-300 truncate">{column.render ? column.render(row) : row[column.key] || '—'}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function BookingsPanel() {
  return (
    <ListPanel
      title="Bookings"
      description="Consultations and sessions booked through the website."
      entity="Booking"
      sort="-appointment_date"
      columns={[
        { key: 'client_name', label: 'Client' },
        { key: 'client_email', label: 'Email' },
        { key: 'appointment_date', label: 'Appointment', render: (r) => (r.appointment_date ? new Date(r.appointment_date).toLocaleString() : '—') },
        { key: 'status', label: 'Status' },
        { key: 'service_type', label: 'Type' }
      ]}
    />
  );
}

export function LeadsPanel() {
  return (
    <ListPanel
      title="Leads"
      description="Everyone who has submitted a form on the site."
      entity="LeadSubmission"
      sort="-created_date"
      columns={[
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' },
        { key: 'source_page', label: 'Source' },
        { key: 'status', label: 'Status' },
        { key: 'commitment', label: 'Notes', wide: true }
      ]}
    />
  );
}