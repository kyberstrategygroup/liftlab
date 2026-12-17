import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Save, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import FieldInput from './FieldInput';

/**
 * Edits one SiteSetting group (header / footer / design / seo / site).
 */
export default function SettingsForm({ group, title, description, fields, defaults }) {
  const [values, setValues] = useState(defaults);
  const [recordId, setRecordId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const queryClient = useQueryClient();

  useEffect(() => {
    let active = true;
    (async () => {
      const rows = await base44.entities.SiteSetting.filter({ key: group }, { limit: 1 });
      const record = (rows.items || [])[0];
      if (!active) return;
      if (record) {
        setRecordId(record.id);
        try {
          setValues({ ...defaults, ...JSON.parse(record.value) });
        } catch {
          setValues(defaults);
        }
      } else {
        setValues(defaults);
      }
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [group, defaults]);

  const save = async () => {
    setSaving(true);
    try {
      const value = JSON.stringify(values);
      if (recordId) {
        await base44.entities.SiteSetting.update(recordId, { value });
      } else {
        const created = await base44.entities.SiteSetting.create({ key: group, value, label: title });
        setRecordId(created.id);
      }
      queryClient.invalidateQueries({ queryKey: ['site-settings', group] });
      toast.success(`${title} saved — live on the website`);
    } catch (error) {
      toast.error(error.message || 'Could not save');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-zinc-500 text-sm py-8">Loading {title.toLowerCase()}…</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-tight">{title}</h2>
          {description && <p className="text-sm text-zinc-400 mt-1">{description}</p>}
        </div>
        <Button onClick={save} disabled={saving} className="bg-blue-600 hover:bg-blue-700">
          {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
          Save changes
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {fields.map((field) => (
          <div key={field.key} className={field.wide ? 'md:col-span-2' : ''}>
            <FieldInput
              field={field}
              value={values[field.key]}
              onChange={(value) => setValues((prev) => ({ ...prev, [field.key]: value }))}
            />
          </div>
        ))}
      </div>
    </div>
  );
}