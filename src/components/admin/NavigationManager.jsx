import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Plus, Pencil, Trash2, ArrowUp, ArrowDown, CornerDownRight } from 'lucide-react';
import { toast } from 'sonner';

/**
 * Navigation items for the header or footer, with nested dropdown support.
 */
export default function NavigationManager({ location = 'header' }) {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState({ label: '', url: '', parent_id: '', visible: true });

  const { data: items = [] } = useQuery({
    queryKey: ['navigation-admin', location],
    queryFn: async () => {
      const page = await base44.entities.NavigationItem.filter(
        { location },
        { sort: 'display_order', limit: 100 }
      );
      return page.items || [];
    }
  });

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ['navigation-admin', location] });
    queryClient.invalidateQueries({ queryKey: ['navigation', location] });
  };

  const topLevel = items.filter((i) => !i.parent_id);

  const openNew = (parent = null) => {
    setDraft({ label: '', url: '', parent_id: parent?.id || '', visible: true });
    setEditing('new');
  };

  const openEdit = (item) => {
    setDraft({ ...item });
    setEditing(item.id);
  };

  const save = async () => {
    if (!draft.label || !draft.url) {
      toast.error('A link needs a label and a destination');
      return;
    }
    if (editing === 'new') {
      await base44.entities.NavigationItem.create({
        ...draft,
        location,
        display_order: items.length + 1
      });
    } else {
      const { id, created_date, updated_date, created_by_id, ...data } = draft;
      await base44.entities.NavigationItem.update(id, data);
    }
    setEditing(null);
    refresh();
    toast.success('Navigation saved');
  };

  const remove = async (item) => {
    if (!window.confirm(`Remove “${item.label}” from the menu?`)) return;
    await base44.entities.NavigationItem.delete(item.id);
    refresh();
  };

  const move = async (item, direction) => {
    const ordered = [...items].sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));
    const index = ordered.findIndex((i) => i.id === item.id);
    const swap = ordered[index + direction];
    if (!swap) return;
    await base44.entities.NavigationItem.bulkUpdate([
      { id: item.id, display_order: swap.display_order ?? index + direction },
      { id: swap.id, display_order: item.display_order ?? index }
    ]);
    refresh();
  };

  const toggleVisible = async (item) => {
    await base44.entities.NavigationItem.update(item.id, { visible: item.visible === false });
    refresh();
  };

  const renderRow = (item, isChild = false) => (
    <div key={item.id} className={`flex items-center gap-3 p-3 hover:bg-zinc-900/60 ${isChild ? 'pl-12' : ''}`}>
      {isChild && <CornerDownRight className="w-3.5 h-3.5 text-zinc-600" />}
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-bold ${item.visible === false ? 'text-zinc-500 line-through' : 'text-white'}`}>
          {item.label}
        </p>
        <p className="text-xs text-zinc-500 truncate">{item.url}</p>
      </div>
      <button className="text-zinc-600 hover:text-white" onClick={() => move(item, -1)} aria-label="Move up">
        <ArrowUp className="w-3.5 h-3.5" />
      </button>
      <button className="text-zinc-600 hover:text-white" onClick={() => move(item, 1)} aria-label="Move down">
        <ArrowDown className="w-3.5 h-3.5" />
      </button>
      <Switch checked={item.visible !== false} onCheckedChange={() => toggleVisible(item)} />
      {!isChild && (
        <Button variant="ghost" size="sm" className="text-zinc-400" onClick={() => openNew(item)}>
          + Dropdown
        </Button>
      )}
      <Button variant="ghost" size="icon" className="text-zinc-400" onClick={() => openEdit(item)}>
        <Pencil className="w-4 h-4" />
      </Button>
      <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-red-400" onClick={() => remove(item)}>
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );

  return (
    <div className="border border-zinc-800">
      <div className="flex items-center justify-between px-3 py-2 border-b border-zinc-800">
        <h3 className="text-sm font-black text-white uppercase tracking-wider">
          {location === 'header' ? 'Header menu' : 'Footer links'}
        </h3>
        <Button size="sm" variant="outline" className="text-black" onClick={() => openNew()}>
          <Plus className="w-3.5 h-3.5 mr-1" />
          Add link
        </Button>
      </div>
      <div className="divide-y divide-zinc-800">
        {topLevel.length === 0 && <p className="p-4 text-sm text-zinc-500">No links yet.</p>}
        {topLevel.map((item) => (
          <div key={item.id}>
            {renderRow(item)}
            {items
              .filter((child) => child.parent_id === item.id)
              .map((child) => renderRow(child, true))}
          </div>
        ))}
      </div>

      <Dialog open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="bg-zinc-950 border-zinc-800 text-white max-w-md">
          <DialogHeader>
            <DialogTitle>{editing === 'new' ? 'Add menu link' : 'Edit menu link'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5 block">Label</label>
              <Input
                value={draft.label || ''}
                onChange={(e) => setDraft({ ...draft, label: e.target.value })}
                className="bg-zinc-900 border-zinc-700 text-white"
                placeholder="Our Services"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5 block">Destination</label>
              <Input
                value={draft.url || ''}
                onChange={(e) => setDraft({ ...draft, url: e.target.value })}
                className="bg-zinc-900 border-zinc-700 text-white"
                placeholder="/Services or https://…"
              />
              <p className="text-[11px] text-zinc-500 mt-1">Pick a page or paste any external link.</p>
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5 block">Parent menu item</label>
              <select
                value={draft.parent_id || ''}
                onChange={(e) => setDraft({ ...draft, parent_id: e.target.value })}
                className="w-full h-10 px-3 bg-zinc-900 border border-zinc-700 text-white text-sm"
              >
                <option value="">Top level</option>
                {topLevel
                  .filter((item) => item.id !== draft.id)
                  .map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
              </select>
            </div>
            <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={save}>
              Save link
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}