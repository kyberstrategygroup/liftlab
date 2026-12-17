import React, { useEffect, useRef, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Plus, Pencil, Trash2, ArrowUp, ArrowDown, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import FieldInput from '@/components/admin/common/FieldInput';
import { DEFAULT_BOOKING_FIELDS } from '@/lib/siteContent';

const IDENTITY_KEYS = ['firstName', 'lastName', 'clientEmail', 'clientPhone'];

const TYPE_OPTIONS = ['text', 'email', 'tel', 'textarea', 'select', 'number', 'date'];

const makeKey = (label, existing) => {
  const base =
    String(label)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '') || 'field';
  let key = base;
  let counter = 2;
  while (existing.includes(key)) {
    key = `${base}_${counter}`;
    counter += 1;
  }
  return key;
};

/**
 * Field builder for the consultation booking form.
 */
export default function BookingFormManager() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState({});
  const [saving, setSaving] = useState(false);
  const seeded = useRef(false);

  const { data: records = [], isLoading } = useQuery({
    queryKey: ['BookingFormField', 'booking'],
    queryFn: async () => {
      const page = await base44.entities.BookingFormField.filter(
        { form_key: 'booking' },
        { sort: 'display_order', limit: 100 }
      );
      return page.items || [];
    }
  });

  useEffect(() => {
    if (isLoading || records.length > 0 || seeded.current) return;
    seeded.current = true;
    base44.entities.BookingFormField
      .bulkCreate(DEFAULT_BOOKING_FIELDS.map((field) => ({ ...field, form_key: 'booking' })))
      .then(() => queryClient.invalidateQueries({ queryKey: ['BookingFormField'] }))
      .catch(() => {});
  }, [isLoading, records.length, queryClient]);

  const refresh = () => queryClient.invalidateQueries({ queryKey: ['BookingFormField'] });

  const openNew = () => {
    setDraft({
      label: '',
      field_key: '',
      placeholder: '',
      help_text: '',
      type: 'text',
      options: [],
      required: false,
      visible: true,
      display_order: records.length + 1
    });
    setEditing('new');
  };

  const openEdit = (record) => {
    setDraft({ ...record });
    setEditing(record.id);
  };

  const save = async () => {
    const label = (draft.label || '').trim();
    if (!label) {
      toast.error('Give the field a label');
      return;
    }
    setSaving(true);
    try {
      if (editing === 'new') {
        await base44.entities.BookingFormField.create({
          form_key: 'booking',
          field_key: makeKey(label, records.map((r) => r.field_key)),
          label,
          placeholder: draft.placeholder || '',
          help_text: draft.help_text || '',
          type: draft.type || 'text',
          options: draft.type === 'select' ? draft.options || [] : [],
          required: draft.required === true,
          visible: draft.visible !== false,
          is_core: false,
          display_order: draft.display_order ?? records.length + 1
        });
      } else {
        await base44.entities.BookingFormField.update(editing, {
          label,
          placeholder: draft.placeholder || '',
          help_text: draft.help_text || '',
          type: draft.type || 'text',
          options: draft.type === 'select' ? draft.options || [] : [],
          required: draft.required === true,
          visible: draft.visible !== false,
          display_order: draft.display_order ?? 0
        });
      }
      refresh();
      setEditing(null);
      toast.success('Field saved');
    } catch (error) {
      toast.error(error.message || 'Could not save the field');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (record) => {
    if (record.is_core) return;
    if (!window.confirm(`Remove “${record.label}” from the booking form?`)) return;
    await base44.entities.BookingFormField.delete(record.id);
    refresh();
    toast.success('Field removed');
  };

  const move = async (record, direction) => {
    const ordered = [...records].sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));
    const index = ordered.findIndex((r) => r.id === record.id);
    const swapWith = ordered[index + direction];
    if (!swapWith) return;
    await base44.entities.BookingFormField.bulkUpdate([
      { id: record.id, display_order: swapWith.display_order ?? index + direction },
      { id: swapWith.id, display_order: record.display_order ?? index }
    ]);
    refresh();
  };

  const isIdentity = IDENTITY_KEYS.includes(draft.field_key);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-black text-white uppercase tracking-tight">Booking form fields</h3>
          <p className="text-sm text-zinc-400 mt-1 max-w-2xl">
            What visitors fill in before choosing a consultation time. Name, email and phone always stay on the form so
            the booking and confirmation email keep working.
          </p>
        </div>
        <Button onClick={openNew} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Add field
        </Button>
      </div>

      {isLoading ? (
        <p className="text-sm text-zinc-500 py-8">Loading…</p>
      ) : records.length === 0 ? (
        <p className="text-sm text-zinc-500 border border-dashed border-zinc-800 p-8 text-center">
          Setting up the default fields…
        </p>
      ) : (
        <div className="divide-y divide-zinc-800 border border-zinc-800">
          {[...records]
            .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0))
            .map((record) => (
              <div key={record.id} className="flex items-center gap-3 p-3 bg-zinc-950 hover:bg-zinc-900/60">
                <div className="flex flex-col">
                  <button className="text-zinc-600 hover:text-white" onClick={() => move(record, -1)} aria-label="Move up">
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button className="text-zinc-600 hover:text-white" onClick={() => move(record, 1)} aria-label="Move down">
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-white truncate">
                    {record.label}
                    {record.required && <span className="text-red-400 ml-1">*</span>}
                  </p>
                  <p className="text-xs text-zinc-500 truncate">
                    {record.type} · {record.field_key}
                    {record.help_text ? ` · ${record.help_text}` : ''}
                  </p>
                </div>

                {record.is_core && (
                  <span className="text-[10px] font-bold uppercase px-2 py-1 bg-zinc-800 text-zinc-400">core</span>
                )}
                {record.visible === false && (
                  <span className="text-[10px] font-bold uppercase px-2 py-1 bg-zinc-800 text-zinc-400">hidden</span>
                )}

                <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white" onClick={() => openEdit(record)}>
                  <Pencil className="w-4 h-4" />
                </Button>
                {!record.is_core && (
                  <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-red-400" onClick={() => remove(record)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            ))}
        </div>
      )}

      <Dialog open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-zinc-950 border-zinc-800 text-white">
          <DialogHeader>
            <DialogTitle>{editing === 'new' ? 'Add a booking field' : `Edit ${draft.label}`}</DialogTitle>
          </DialogHeader>

          <div className="grid md:grid-cols-2 gap-5 py-2">
            <div className="md:col-span-2">
              <FieldInput
                field={{ key: 'label', label: 'Field label' }}
                value={draft.label}
                onChange={(value) => setDraft((prev) => ({ ...prev, label: value }))}
              />
            </div>

            <div>
              <FieldInput
                field={{ key: 'placeholder', label: 'Placeholder' }}
                value={draft.placeholder}
                onChange={(value) => setDraft((prev) => ({ ...prev, placeholder: value }))}
              />
            </div>

            <div>
              <FieldInput
                field={{ key: 'type', label: 'Field type', type: 'select', options: TYPE_OPTIONS }}
                value={draft.type}
                onChange={(value) => setDraft((prev) => ({ ...prev, type: value }))}
              />
            </div>

            <div className="md:col-span-2">
              <FieldInput
                field={{ key: 'help_text', label: 'Helper text', help: 'Optional line under the field' }}
                value={draft.help_text}
                onChange={(value) => setDraft((prev) => ({ ...prev, help_text: value }))}
              />
            </div>

            {draft.type === 'select' && (
              <div className="md:col-span-2">
                <FieldInput
                  field={{ key: 'options', label: 'Choices', type: 'list', help: 'One per line' }}
                  value={draft.options}
                  onChange={(value) => setDraft((prev) => ({ ...prev, options: value }))}
                />
              </div>
            )}

            {!isIdentity && (
              <div>
                <FieldInput
                  field={{ key: 'required', label: 'Required', type: 'boolean' }}
                  value={draft.required}
                  onChange={(value) => setDraft((prev) => ({ ...prev, required: value }))}
                />
              </div>
            )}

            {!isIdentity && (
              <div>
                <FieldInput
                  field={{ key: 'visible', label: 'Show on the form', type: 'boolean' }}
                  value={draft.visible !== false}
                  onChange={(value) => setDraft((prev) => ({ ...prev, visible: value }))}
                />
              </div>
            )}

            <div>
              <FieldInput
                field={{ key: 'display_order', label: 'Order', type: 'number' }}
                value={draft.display_order}
                onChange={(value) => setDraft((prev) => ({ ...prev, display_order: value }))}
              />
            </div>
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