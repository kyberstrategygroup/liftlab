import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Upload, Search, Check } from 'lucide-react';
import { toast } from 'sonner';

export default function MediaPicker({ open, onClose, onSelect }) {
  const [search, setSearch] = useState('');
  const [uploading, setUploading] = useState(false);
  const [assets, setAssets] = useState([]);

  const { data: loaded = [], refetch } = useQuery({
    queryKey: ['media-assets'],
    queryFn: async () => {
      const page = await base44.entities.MediaAsset.list({ sort: '-created_date', limit: 300 });
      return page.items || [];
    },
    enabled: open
  });

  useEffect(() => setAssets(loaded), [loaded]);

  const handleUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      const asset = await base44.entities.MediaAsset.create({
        name: file.name,
        url: file_url,
        type: file.type.startsWith('video') ? 'video' : 'image',
        size_kb: Math.round(file.size / 1024)
      });
      setAssets((prev) => [asset, ...prev]);
      toast.success('Uploaded to media library');
    } finally {
      setUploading(false);
    }
  };

  const filtered = assets.filter((a) =>
    (a.name || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl bg-zinc-950 border-zinc-800 text-white">
        <DialogHeader>
          <DialogTitle>Media Library</DialogTitle>
        </DialogHeader>

        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-3 text-zinc-500" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search media"
              className="pl-9 bg-zinc-900 border-zinc-700 text-white"
            />
          </div>
          <label className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold uppercase cursor-pointer">
            <Upload className="w-4 h-4" />
            {uploading ? 'Uploading…' : 'Upload'}
            <input type="file" className="hidden" onChange={handleUpload} disabled={uploading} />
          </label>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-h-[50vh] overflow-y-auto py-2">
          {filtered.map((asset) => (
            <button
              key={asset.id}
              onClick={() => {
                onSelect(asset.url);
                onClose();
              }}
              className="group text-left border border-zinc-800 hover:border-blue-500 bg-zinc-900"
            >
              <div className="aspect-square bg-zinc-800 overflow-hidden flex items-center justify-center">
                {asset.type === 'video' ? (
                  <span className="text-xs text-zinc-400 uppercase">Video</span>
                ) : (
                  <img src={asset.url} alt={asset.alt_text || asset.name} className="w-full h-full object-cover" />
                )}
              </div>
              <div className="p-2 flex items-center justify-between gap-2">
                <span className="text-[11px] text-zinc-400 truncate">{asset.name}</span>
                <Check className="w-3 h-3 text-blue-500 opacity-0 group-hover:opacity-100" />
              </div>
            </button>
          ))}
          {filtered.length === 0 && (
            <p className="col-span-full text-sm text-zinc-500 py-8 text-center">
              No media yet. Upload an image or video to reuse it anywhere on the site.
            </p>
          )}
        </div>
        <div className="flex justify-end">
          <Button variant="outline" size="sm" className="text-black" onClick={() => refetch()}>
            Refresh
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}