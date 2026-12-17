import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const NATIVE_TYPES = ['email', 'tel', 'number', 'date'];

/**
 * Renders one booking form field from its saved definition.
 */
export default function BookingField({ field, value, onChange }) {
  const common = {
    value: value || '',
    onChange: (e) => onChange(e.target.value),
    placeholder: field.placeholder || ''
  };

  return (
    <div>
      <Label className="text-sm font-bold uppercase tracking-wider mb-2 block">
        {field.label}
        {field.required ? ' *' : ''}
      </Label>

      {field.type === 'textarea' ? (
        <Textarea rows={3} {...common} />
      ) : field.type === 'select' ? (
        <select
          {...common}
          className="w-full h-9 px-3 border border-zinc-200 bg-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-600"
        >
          <option value="">Select an option…</option>
          {(field.options || []).map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <Input type={NATIVE_TYPES.includes(field.type) ? field.type : 'text'} {...common} />
      )}

      {field.help_text && <p className="text-xs text-zinc-500 mt-1">{field.help_text}</p>}
    </div>
  );
}