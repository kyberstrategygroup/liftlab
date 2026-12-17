import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Image as ImageIcon } from 'lucide-react';
import MediaPicker from './MediaPicker';

const inputClass = 'bg-zinc-900 border-zinc-700 text-white';

/**
 * Renders one editable field. Field shape:
 * { key, label, type, help, options, placeholder }
 * type: text | textarea | richtext | number | boolean | select | color | image | video | link | list
 */
export default function FieldInput({ field, value, onChange }) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const val = value ?? '';

  const label = (
    <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5 block">
      {field.label}
      {field.help && <span className="ml-2 normal-case font-normal text-zinc-500">{field.help}</span>}
    </label>
  );

  if (field.type === 'boolean') {
    return (
      <div className="flex items-center justify-between border border-zinc-800 bg-zinc-900/50 px-3 py-2.5">
        <span className="text-sm text-zinc-300">{field.label}</span>
        <Switch checked={value === true} onCheckedChange={onChange} />
      </div>
    );
  }

  if (field.type === 'select') {
    return (
      <div>
        {label}
        <select
          value={val}
          onChange={(e) => onChange(e.target.value)}
          className="w-full h-10 px-3 bg-zinc-900 border border-zinc-700 text-white text-sm"
        >
          {(field.options || []).map((option) => {
            const optionValue = typeof option === 'string' ? option : option.value;
            const optionLabel = typeof option === 'string' ? option : option.label;
            return (
              <option key={optionValue} value={optionValue}>
                {optionLabel}
              </option>
            );
          })}
        </select>
      </div>
    );
  }

  if (field.type === 'color') {
    return (
      <div>
        {label}
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={val || '#000000'}
            onChange={(e) => onChange(e.target.value)}
            className="h-10 w-14 bg-zinc-900 border border-zinc-700"
          />
          <Input value={val} onChange={(e) => onChange(e.target.value)} className={inputClass} />
        </div>
      </div>
    );
  }

  if (field.type === 'image' || field.type === 'video') {
    return (
      <div>
        {label}
        <div className="flex gap-2">
          <Input
            value={val}
            onChange={(e) => onChange(e.target.value)}
            placeholder={field.type === 'image' ? 'https://…' : 'YouTube URL'}
            className={inputClass}
          />
          {field.type === 'image' && (
            <Button type="button" variant="outline" size="icon" className="text-black shrink-0" onClick={() => setPickerOpen(true)}>
              <ImageIcon className="w-4 h-4" />
            </Button>
          )}
        </div>
        {field.type === 'image' && val && (
          <img src={val} alt="" className="mt-2 h-20 w-auto border border-zinc-800 object-cover" />
        )}
        <MediaPicker open={pickerOpen} onClose={() => setPickerOpen(false)} onSelect={onChange} />
      </div>
    );
  }

  if (field.type === 'textarea' || field.type === 'richtext' || field.type === 'list' || field.type === 'json') {
    const rows = field.type === 'list' || field.type === 'json' ? 6 : 4;
    const textValue = field.type === 'list' && Array.isArray(value) ? value.join('\n') : val;
    return (
      <div>
        {label}
        <Textarea
          rows={rows}
          value={textValue}
          onChange={(e) =>
            onChange(field.type === 'list' ? e.target.value.split('\n').filter((l) => l.trim() !== '') : e.target.value)
          }
          placeholder={field.placeholder}
          className={`${inputClass} font-${field.type === 'json' ? 'mono' : 'normal'} text-sm`}
        />
        {field.type === 'list' && <p className="text-[11px] text-zinc-500 mt-1">One item per line.</p>}
      </div>
    );
  }

  if (field.type === 'number') {
    return (
      <div>
        {label}
        <Input
          type="number"
          value={val}
          onChange={(e) => onChange(Number(e.target.value))}
          className={inputClass}
        />
      </div>
    );
  }

  return (
    <div>
      {label}
      <Input
        value={val}
        onChange={(e) => onChange(e.target.value)}
        placeholder={field.placeholder || (field.type === 'link' ? '/StartNow or https://…' : '')}
        className={inputClass}
      />
    </div>
  );
}