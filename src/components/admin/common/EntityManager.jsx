import React, { useMemo, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Plus, Pencil, Trash2, ArrowUp, ArrowDown, Search, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import FieldInput from './FieldInput';

/**
 * Generic list + editor for any content entity.
 */
export default function EntityManager({
  entity,
  title,
  description,
  fields,
  makeDefault,
  primary,
  secondary,
  thumb,
  orderField = 'display_order',
  addLabel = 'Add new',
  filter = {},
  fixedValues = {}
}) {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState({});
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');

  const hasFilter = Object.keys(filter).length > 0;

  const { data: records = [], isLoading } = useQuery({
    queryKey: [entity, 'admin', JSON.stringify(filter)],
    queryFn: async () => {
      const page = hasFilter
        ? await base44.entities[entity].filter(filter, { sort: orderField, limit: 200 })
        : await base44.entities[entity].list({ sort: orderField, limit: 200 });
      return page.items || [];
    }
  });

  const refresh = () => queryClient.invalidateQueries({ queryKey: [entity, 'admin'] });

  const openNew = () => {
    setDraft({ ...makeDefault(), ...fixedValues });
    setEditing('new');
  };

  const openEdit = (record) => {
    setDraft({ ...record });
    setEditing(record.id);
  };

  const save = async () => {
    setSaving(true);
    try {
      if (editing === 'new') {
        await base44.entities[entity].create({ ...draft, ...fixedValues });
      } else {
        const { id, created_date, updated_date, created_by_id, ...data } = draft;
        await base44.entities[entity].update(id, data);
      }
      refresh();
      setEditing(null);
      toast.success('Saved');
    } catch (error) {
      toast.error(error.message || 'Could not save');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (record) => {
    if (!window.confirm(`Delete “${primary(record)}”? This removes it from the website.`)) return;
    await base44.entities[entity].delete(record.id);
    refresh();
    toast.success('Deleted');
  };

  const move = async (record, direction) => {
    const ordered = [...records].sort((a, b) => (a[orderField] ?? 0) - (b[orderField] ?? 0));
    const index = ordered.findIndex((r) => r.id === record.id);
    const swapWith = ordered[index + direction];
    if (!swapWith) return;
    await base44.entities[entity].bulkUpdate([
      { id: record.id, [orderField]: swapWith[orderField] ?? index + direction },
      { id: swapWith.id, [orderField]: record[orderField] ?? index }
    ]);
    refresh();
  };

  const filtered = useMemo(
    () => records.filter((r) => primary(r).toLowerCase().includes(search.toLowerCase())),
    [records, search]
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-tight">{title}</h2>
          {description && <p className="text-sm text-zinc-400 mt-1 max-w-2xl">{description}</p>}
        </div>
        <Button onClick={openNew} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          {addLabel}
        </Button>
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
        <div className="text-zinc-500 text-sm py-8">Loading…</div>
      ) : filtered.length === 0 ? (
        <div className="border border-dashed border-zinc-800 p-10 text-center text-sm text-zinc-500">
          Nothing here yet.
        </div>
      ) : (
        <div className="divide-y divide-zinc-800 border border-zinc-800">
          {filtered.map((record) => (
            <div key={record.id} className="flex items-center gap-4 p-3 bg-zinc-950 hover:bg-zinc-900/60">
              <div className="flex flex-col">
                <button className="text-zinc-600 hover:text-white" onClick={() => move(record, -1)} aria-label="Move up">
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button className="text-zinc-600 hover:text-white" onClick={() => move(record, 1)} aria-label="Move down">
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>

              {thumb && thumb(record) && (
                <img src={thumb(record)} alt="" className="w-12 h-12 object-cover border border-zinc-800 shrink-0" />
              )}

              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white truncate">{primary(record)}</p>
                {secondary && <p className="text-xs text-zinc-500 truncate">{secondary(record)}</p>}
              </div>

              {record.status && (
                <span
                  className={`text-[10px] font-bold uppercase px-2 py-1 ${
                    record.status === 'published' ? 'bg-green-900/40 text-green-400' : 'bg-yellow-900/40 text-yellow-400'
                  }`}
                >
                  {record.status}
                </span>
              )}
              {record.visible === false && (
                <span className="text-[10px] font-bold uppercase px-2 py-1 bg-zinc-800 text-zinc-400">hidden</span>
              )}

              <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white" onClick={() => openEdit(record)}>
                <Pencil className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-red-400" onClick={() => remove(record)}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      )}

      <Dialog open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-zinc-950 border-zinc-800 text-white">
          <DialogHeader>
            <DialogTitle>{editing === 'new' ? addLabel : `Edit ${primary(draft)}`}</DialogTitle>
          </DialogHeader>
          <div className="grid md:grid-cols-2 gap-5 py-2">
            {fields.map((field) => (
              <div key={field.key} className={field.wide ? 'md:col-span-2' : ''}>
                <FieldInput
                  field={field}
                  value={draft[field.key]}
                  onChange={(value) => setDraft((prev) => ({ ...prev, [field.key]: value }))}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" className="text-black" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button onClick={save} disabled={saving} className="bg-blue-600 hover:bg-blue-700">
              {saving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Save
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}