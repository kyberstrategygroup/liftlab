import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Pencil } from 'lucide-react';
import { toast } from 'sonner';
import SettingsForm from './common/SettingsForm';
import FieldInput from './common/FieldInput';
import { SEO_FIELDS } from './fieldDefs';
import { DEFAULT_SEO } from '@/lib/siteContent';

export default function SeoManager() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState({});

  const { data: pages = [] } = useQuery({
    queryKey: ['site-pages-admin'],
    queryFn: async () => {
      const page = await base44.entities.SitePage.list({ sort: 'display_order', limit: 200 });
      return page.items || [];
    }
  });

  const save = async () => {
    const { id, created_date, updated_date, created_by_id, ...data } = draft;
    await base44.entities.SitePage.update(id, data);
    queryClient.invalidateQueries({ queryKey: ['site-pages-admin'] });
    queryClient.invalidateQueries({ queryKey: ['site-pages'] });
    setEditing(null);
    toast.success('Page SEO saved');
  };

  return (
    <div className="space-y-10">
      <SettingsForm
        group="seo"
        title="SEO Management"
        description="Global search and social defaults, plus per-page titles, descriptions and redirects."
        fields={SEO_FIELDS}
        defaults={DEFAULT_SEO}
      />

      <div className="space-y-3">
        <h3 className="text-sm font-black text-white uppercase tracking-wider">Page-level SEO</h3>
        <div className="border border-zinc-800 divide-y divide-zinc-800">
          {pages.map((page) => (
            <div key={page.id} className="flex items-center gap-3 p-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white">{page.name}</p>
                <p className="text-xs text-zinc-500 truncate">{page.slug}</p>
                <p className="text-xs text-zinc-500 truncate">{page.seo_title || 'No SEO title set'}</p>
              </div>
              {page.no_index && (
                <span className="text-[10px] uppercase px-2 py-1 bg-zinc-800 text-zinc-400">no index</span>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="text-zinc-400"
                onClick={() => {
                  setDraft({ ...page });
                  setEditing(page.id);
                }}
              >
                <Pencil className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>

      <Dialog open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="bg-zinc-950 border-zinc-800 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>SEO for {draft.name}</DialogTitle>
          </DialogHeader>
          <div className="grid md:grid-cols-2 gap-4">
            <FieldInput field={{ key: 'seo_title', label: 'SEO title', type: 'text' }} value={draft.seo_title} onChange={(v) => setDraft({ ...draft, seo_title: v })} />
            <FieldInput field={{ key: 'slug', label: 'URL slug', type: 'text' }} value={draft.slug} onChange={(v) => setDraft({ ...draft, slug: v })} />
            <div className="md:col-span-2">
              <FieldInput field={{ key: 'seo_description', label: 'Meta description', type: 'textarea' }} value={draft.seo_description} onChange={(v) => setDraft({ ...draft, seo_description: v })} />
            </div>
            <FieldInput field={{ key: 'og_image', label: 'Social sharing image', type: 'image' }} value={draft.og_image} onChange={(v) => setDraft({ ...draft, og_image: v })} />
            <FieldInput field={{ key: 'canonical_url', label: 'Canonical URL', type: 'text' }} value={draft.canonical_url} onChange={(v) => setDraft({ ...draft, canonical_url: v })} />
            <FieldInput field={{ key: 'redirect_from', label: 'Redirect from (old URL)', type: 'text' }} value={draft.redirect_from} onChange={(v) => setDraft({ ...draft, redirect_from: v })} />
            <div className="flex items-center justify-between border border-zinc-800 px-3 py-2.5">
              <span className="text-sm text-zinc-300">Hide from search engines</span>
              <Switch checked={draft.no_index === true} onCheckedChange={(v) => setDraft({ ...draft, no_index: v })} />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-3">
            <Button variant="outline" className="text-black" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700" onClick={save}>
              Save
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}