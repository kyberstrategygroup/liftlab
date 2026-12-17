import React, { useMemo, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Upload, Search, Trash2, Pencil, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import FieldInput from './common/FieldInput';

const EDIT_FIELDS = [
  { key: 'name', label: 'File name', type: 'text' },
  { key: 'alt_text', label: 'Alt text', type: 'text' },
  { key: 'caption', label: 'Caption', type: 'text' },
  { key: 'description', label: 'Accessibility description', type: 'textarea', wide: true },
  { key: 'folder', label: 'Folder', type: 'text' },
  { key: 'type', label: 'Type', type: 'select', options: ['image', 'video', 'logo', 'icon', 'pdf', 'document', 'external_video', 'other'] }
];

export default function MediaLibrary() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [uploading, setUploading] = useState(false);
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState({});

  const { data: assets = [], isLoading } = useQuery({
    queryKey: ['media-assets-admin'],
    queryFn: async () => {
      const page = await base44.entities.MediaAsset.list({ sort: '-created_date', limit: 300 });
      return page.items || [];
    }
  });

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ['media-assets-admin'] });
    queryClient.invalidateQueries({ queryKey: ['media-assets'] });
  };

  const handleUpload = async (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    setUploading(true);
    try {
      for (const file of files) {
        const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
        await base44.entities.MediaAsset.create({
          name: file.name,
          url: file_url,
          type: file.type.startsWith('video') ? 'video' : 'image',
          size_kb: Math.round(file.size / 1024)
        });
      }
      refresh();
      toast.success('Uploaded');
    } finally {
      setUploading(false);
    }
  };

  const addExternal = async () => {
    const url = window.prompt('Paste an image or video URL');
    if (!url) return;
    await base44.entities.MediaAsset.create({
      name: url.split('/').pop() || 'External media',
      url,
      type: url.includes('youtu') ? 'external_video' : 'image'
    });
    refresh();
  };

  const findUsage = async (asset) => {
    const [content, services, team, testimonials, settings] = await Promise.all([
      base44.entities.EditableContent.list({ limit: 1000 }),
      base44.entities.Service.list({ limit: 200 }),
      base44.entities.Trainer.list({ limit: 100 }),
      base44.entities.Testimonial.list({ limit: 200 }),
      base44.entities.SiteSetting.list({ limit: 50 })
    ]);
    const buckets = [
      ['page content', content.items || []],
      ['services', services.items || []],
      ['team', team.items || []],
      ['testimonials', testimonials.items || []],
      ['settings', settings.items || []]
    ];
    return buckets
      .filter(([, records]) => JSON.stringify(records).includes(asset.url))
      .map(([label]) => label);
  };

  const remove = async (asset) => {
    const used = await findUsage(asset);
    const message = used.length
      ? `This file is used in: ${used.join(', ')}. Deleting it will leave those spots broken. Delete anyway?`
      : `Delete “${asset.name}”?`;
    if (!window.confirm(message)) return;
    await base44.entities.MediaAsset.delete(asset.id);
    refresh();
    toast.success('Deleted');
  };

  const save = async () => {
    const { id, created_date, updated_date, created_by_id, ...data } = draft;
    await base44.entities.MediaAsset.update(id, data);
    setEditing(null);
    refresh();
    toast.success('Saved');
  };

  const filtered = useMemo(
    () => assets.filter((a) => `${a.name} ${a.folder || ''}`.toLowerCase().includes(search.toLowerCase())),
    [assets, search]
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-tight">Media Library</h2>
          <p className="text-sm text-zinc-400 mt-1 max-w-2xl">
            Every image, video and document on the site. Pick from here anywhere you edit content.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="text-black" onClick={addExternal}>
            Add by URL
          </Button>
          <label className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold uppercase cursor-pointer">
            {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            Upload
            <input type="file" multiple className="hidden" onChange={handleUpload} disabled={uploading} />
          </label>
        </div>
      </div>

      <div className="relative max-w-sm">
        <Search className="w-4 h-4 absolute left-3 top-3 text-zinc-500" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search media"
          className="pl-9 bg-zinc-900 border-zinc-700 text-white"
        />
      </div>

      {isLoading ? (
        <div className="text-zinc-500 text-sm">Loading media…</div>
      ) : filtered.length === 0 ? (
        <div className="border border-dashed border-zinc-800 p-10 text-center text-sm text-zinc-500">
          No media yet. Upload your first image.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {filtered.map((asset) => (
            <div key={asset.id} className="border border-zinc-800 bg-zinc-900/40 group">
              <div className="aspect-square bg-zinc-800 overflow-hidden flex items-center justify-center">
                {asset.type === 'video' || asset.type === 'external_video' ? (
                  <span className="text-xs uppercase text-zinc-400">Video</span>
                ) : (
                  <img src={asset.url} alt={asset.alt_text || asset.name} className="w-full h-full object-cover" />
                )}
              </div>
              <div className="p-2">
                <p className="text-xs text-white truncate">{asset.name}</p>
                <p className="text-[10px] text-zinc-500 truncate">{asset.folder || 'General'}</p>
                <div className="flex justify-end gap-1 mt-1">
                  <button
                    className="text-zinc-500 hover:text-white"
                    onClick={() => {
                      setDraft({ ...asset });
                      setEditing(asset.id);
                    }}
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button className="text-zinc-500 hover:text-red-400" onClick={() => remove(asset)}>
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="bg-zinc-950 border-zinc-800 text-white max-w-xl">
          <DialogHeader>
            <DialogTitle>Edit media</DialogTitle>
          </DialogHeader>
          <div className="grid sm:grid-cols-2 gap-4">
            {EDIT_FIELDS.map((field) => (
              <div key={field.key} className={field.wide ? 'sm:col-span-2' : ''}>
                <FieldInput field={field} value={draft[field.key]} onChange={(v) => setDraft({ ...draft, [field.key]: v })} />
              </div>
            ))}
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