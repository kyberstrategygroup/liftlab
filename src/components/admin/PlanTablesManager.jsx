import React, { useEffect, useRef } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import EntityManager from '@/components/admin/common/EntityManager';
import { DEFAULT_FOUNDATION_ROWS, DEFAULT_SCHEDULES } from '@/lib/siteContent';

/**
 * Creates the default rows the first time an empty table is opened.
 */
function useSeedOnce(entity, defaults, extra = {}) {
  const queryClient = useQueryClient();
  const seeded = useRef(false);

  const { data: rows = [], isLoading } = useQuery({
    queryKey: [entity, 'seed-check'],
    queryFn: async () => {
      const page = await base44.entities[entity].list({ limit: 1 });
      return page.items || [];
    }
  });

  useEffect(() => {
    if (isLoading || rows.length > 0 || seeded.current) return;
    seeded.current = true;
    base44.entities[entity]
      .bulkCreate(defaults.map((row) => ({ ...row, ...extra })))
      .then(() => queryClient.invalidateQueries({ queryKey: [entity] }))
      .catch(() => {});
  }, [isLoading, rows.length, entity]);
}

const FOUNDATION_FIELDS = [
  { key: 'row_label', label: 'Row label', wide: true },
  { key: 'essential_value', label: 'Essential column' },
  { key: 'gold_value', label: 'Gold column' },
  { key: 'display_order', label: 'Order', type: 'number' },
  { key: 'visible', label: 'Show on website', type: 'boolean' }
];

const SCHEDULE_FIELDS = [
  { key: 'label', label: 'Schedule name', wide: true },
  { key: 'image_url', label: 'Schedule image', type: 'image', wide: true },
  { key: 'alt_text', label: 'Image description', wide: true, help: 'For accessibility' },
  { key: 'display_order', label: 'Order', type: 'number' },
  { key: 'visible', label: 'Show on website', type: 'boolean' }
];

export default function PlanTablesManager() {
  useSeedOnce('PlanRow', DEFAULT_FOUNDATION_ROWS, { table_key: 'foundation', visible: true });
  useSeedOnce('ScheduleBlock', DEFAULT_SCHEDULES, { visible: true });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-black text-white uppercase tracking-tight">Pricing & Schedule Tables</h2>
        <p className="text-sm text-zinc-400 mt-1 max-w-2xl">
          The Foundation comparison table and the weekly schedule images on the Start Now page. Table headings and
          enroll links live under Page Management → Start Now.
        </p>
      </div>

      <Tabs defaultValue="foundation">
        <TabsList className="bg-zinc-900 border border-zinc-800">
          <TabsTrigger value="foundation" className="data-[state=active]:bg-blue-600">Foundation table</TabsTrigger>
          <TabsTrigger value="schedule" className="data-[state=active]:bg-blue-600">Weekly schedule</TabsTrigger>
        </TabsList>

        <TabsContent value="foundation" className="pt-6">
          <EntityManager
            entity="PlanRow"
            filter={{ table_key: 'foundation' }}
            fixedValues={{ table_key: 'foundation', visible: true }}
            fields={FOUNDATION_FIELDS}
            makeDefault={() => ({ display_order: 99 })}
            primary={(row) => row.row_label || 'New row'}
            secondary={(row) => `${row.essential_value || '—'} · ${row.gold_value || '—'}`}
            addLabel="Add row"
            title="Membership rows"
            description="Each row is one line of the Essential vs Gold comparison."
          />
        </TabsContent>

        <TabsContent value="schedule" className="pt-6">
          <EntityManager
            entity="ScheduleBlock"
            fields={SCHEDULE_FIELDS}
            makeDefault={() => ({ display_order: 99 })}
            primary={(row) => row.label || 'New schedule'}
            secondary={(row) => row.alt_text || ''}
            thumb={(row) => row.image_url}
            addLabel="Add schedule"
            title="Schedule images"
            description="The schedule images shown under the Foundation offer, in order."
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}