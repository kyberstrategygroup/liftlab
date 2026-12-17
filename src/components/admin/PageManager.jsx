import React, { useEffect, useMemo, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Plus, Copy, Trash2, FileText, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import PageEditor from './PageEditor';
import { ensureSiteContent } from '@/lib/seedSite';

export default function PageManager() {
  const queryClient = useQueryClient();
  const [selected, setSelected] = useState(null);
  const [seeding, setSeeding] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [newPage, setNewPage] = useState({ name: '', slug: '', parent_slug: '' });

  const { data: pages = [], isLoading, refetch } = useQuery({
    queryKey: ['site-pages-admin'],
    queryFn: async () => {
      const page = await base44.entities.SitePage.list({ sort: 'display_order', limit: 200 });
      return page.items || [];
    }
  });

  useEffect(() => {
    let active = true;
    setSeeding(true);
    ensureSiteContent()
      .then(() => {
        if (active) refetch();
      })
      .finally(() => active && setSeeding(false));
    return () => {
      active = false;
    };
  }, []);

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ['site-pages-admin'] });
    queryClient.invalidateQueries({ queryKey: ['site-pages'] });
    refetch();
  };

  const tree = useMemo(() => {
    const parents = pages.filter((p) => !p.parent_slug);
    return parents.map((parent) => ({
      ...parent,
      children: pages.filter((p) => p.parent_slug && p.parent_slug === parent.slug)
    }));
  }, [pages]);

  const duplicatePage = async (page) => {
    const { id, created_date, updated_date, created_by_id, ...data } = page;
    const created = await base44.entities.SitePage.create({
      ...data,
      name: `${page.name} (copy)`,
      page_id: `${page.page_id}-copy-${Date.now()}`,
      slug: `${page.slug}-copy`,
      status: 'draft',
      is_system: false
    });
    refresh();
    setSelected(created);
    toast.success('Page duplicated');
  };

  const deletePage = async (page) => {
    if (page.is_system) {
      toast.error('Built-in pages can be unpublished, but not deleted');
      return;
    }
    if (!window.confirm(`Delete “${page.name}”?`)) return;
    await base44.entities.SitePage.delete(page.id);
    refresh();
    toast.success('Page deleted');
  };

  const createPage = async () => {
    if (!newPage.name || !newPage.slug) {
      toast.error('A page needs a name and a URL');
      return;
    }
    const slug = newPage.slug.startsWith('/') ? newPage.slug : `/${newPage.slug}`;
    const created = await base44.entities.SitePage.create({
      name: newPage.name,
      page_id: newPage.name.replace(/[^a-zA-Z0-9]/g, ''),
      slug,
      parent_slug: newPage.parent_slug,
      title: newPage.name,
      status: 'draft',
      show_in_nav: true,
      display_order: pages.length + 1,
      page_type: 'custom',
      is_system: false
    });
    setCreateOpen(false);
    setNewPage({ name: '', slug: '', parent_slug: '' });
    refresh();
    setSelected(created);
  };

  if (selected) {
    return <PageEditor page={selected} onBack={() => setSelected(null)} />;
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-tight">Page Management</h2>
          <p className="text-sm text-zinc-400 mt-1 max-w-2xl">
            Every public page, its sections, content and SEO. Open a page to edit it, reorder its
            sections, or publish changes.
          </p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => setCreateOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          New page
        </Button>
      </div>

      {(isLoading || seeding) && <div className="text-zinc-500 text-sm">Loading pages…</div>}

      <div className="border border-zinc-800 divide-y divide-zinc-800">
        {tree.map((page) => (
          <div key={page.id}>
            <div className="flex items-center gap-3 p-3 hover:bg-zinc-900/60">
              <button className="flex items-center gap-3 flex-1 text-left" onClick={() => setSelected(page)}>
                <FileText className="w-4 h-4 text-zinc-500" />
                <span className="text-sm font-bold text-white">{page.name}</span>
                <span className="text-xs text-zinc-500">{page.slug}</span>
                <span
                  className={`text-[10px] font-bold uppercase px-2 py-0.5 ${
                    page.status === 'published' ? 'bg-green-900/40 text-green-400' : 'bg-yellow-900/40 text-yellow-400'
                  }`}
                >
                  {page.status}
                </span>
              </button>
              <button className="text-zinc-500 hover:text-white" title="Duplicate page" onClick={() => duplicatePage(page)}>
                <Copy className="w-4 h-4" />
              </button>
              <button className="text-zinc-500 hover:text-red-400" title="Delete page" onClick={() => deletePage(page)}>
                <Trash2 className="w-4 h-4" />
              </button>
              <button className="text-zinc-500 hover:text-white" onClick={() => setSelected(page)}>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            {page.children.map((child) => (
              <button
                key={child.id}
                className="w-full flex items-center gap-3 p-3 pl-12 text-left hover:bg-zinc-900/60 border-t border-zinc-800/60"
                onClick={() => setSelected(child)}
              >
                <FileText className="w-3.5 h-3.5 text-zinc-600" />
                <span className="text-sm text-zinc-300">{child.name}</span>
                <span className="text-xs text-zinc-600">{child.slug}</span>
                <span
                  className={`text-[10px] font-bold uppercase px-2 py-0.5 ${
                    child.status === 'published' ? 'bg-green-900/40 text-green-400' : 'bg-yellow-900/40 text-yellow-400'
                  }`}
                >
                  {child.status}
                </span>
              </button>
            ))}
          </div>
        ))}
      </div>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="bg-zinc-950 border-zinc-800 text-white max-w-md">
          <DialogHeader>
            <DialogTitle>New page</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5 block">Page name</label>
              <Input
                value={newPage.name}
                onChange={(e) => setNewPage({ ...newPage, name: e.target.value })}
                className="bg-zinc-900 border-zinc-700 text-white"
                placeholder="Summer Programs"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5 block">URL slug</label>
              <Input
                value={newPage.slug}
                onChange={(e) => setNewPage({ ...newPage, slug: e.target.value })}
                className="bg-zinc-900 border-zinc-700 text-white"
                placeholder="/SummerPrograms"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5 block">Parent page</label>
              <select
                value={newPage.parent_slug}
                onChange={(e) => setNewPage({ ...newPage, parent_slug: e.target.value })}
                className="w-full h-10 px-3 bg-zinc-900 border border-zinc-700 text-white text-sm"
              >
                <option value="">Top level</option>
                {pages.filter((p) => !p.parent_slug).map((p) => (
                  <option key={p.id} value={p.slug}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
            <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={createPage}>
              Create page
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}