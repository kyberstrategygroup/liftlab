import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import {
  ArrowLeft, Save, Globe, Eye, EyeOff, Copy, Trash2, Plus, ChevronDown, ChevronRight,
  GripVertical, Loader2, ExternalLink, RefreshCw
} from 'lucide-react';
import { toast } from 'sonner';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { getPageDefinition, SECTION_TEMPLATES } from '@/lib/siteContent';
import FieldInput from '@/components/admin/common/FieldInput';

const ADMIN_FIELDS = [
  { key: 'heading', label: 'Heading', type: 'text' },
  { key: 'subheading', label: 'Subheading', type: 'text' },
  { key: 'body', label: 'Body text', type: 'textarea', wide: true },
  { key: 'image_url', label: 'Image', type: 'image' },
  { key: 'video_url', label: 'Video URL', type: 'video' },
  { key: 'button_text', label: 'Button text', type: 'text' },
  { key: 'button_url', label: 'Button link', type: 'link' },
  { key: 'items', label: 'List items', type: 'list', wide: true },
  { key: 'background_color', label: 'Background colour', type: 'color' },
  { key: 'text_color', label: 'Text colour', type: 'color' },
  { key: 'align', label: 'Text alignment', type: 'select', options: ['left', 'center', 'right'] },
  { key: 'columns', label: 'Columns', type: 'number' },
  { key: 'spacing', label: 'Section spacing', type: 'select', options: ['sm', 'md', 'lg'] },
  { key: 'hide_desktop', label: 'Hide on desktop', type: 'boolean' },
  { key: 'hide_mobile', label: 'Hide on mobile', type: 'boolean' }
];

export default function PageEditor({ page, onBack }) {
  const definition = getPageDefinition(page.page_id);
  const queryClient = useQueryClient();
  const [values, setValues] = useState({});
  const [rows, setRows] = useState({});
  const [sections, setSections] = useState([]);
  const [meta, setMeta] = useState(page);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [openSections, setOpenSections] = useState({});
  const [addOpen, setAddOpen] = useState(false);
  const [previewKey, setPreviewKey] = useState(0);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setMeta(page);
    (async () => {
      const [contentPage, sectionPage] = await Promise.all([
        base44.entities.EditableContent.filter({ page_id: page.page_id }, { limit: 500 }),
        base44.entities.PageSection.filter({ page_id: page.page_id }, { sort: 'display_order', limit: 200 })
      ]);
      if (!active) return;
      const rowMap = {};
      const valueMap = {};
      // Start from the live website defaults, then layer saved values on top
      (definition?.sections || []).forEach((section) => {
        section.fields.forEach((field) => {
          valueMap[field.key] = field.default ?? '';
        });
      });
      (contentPage.items || []).forEach((row) => {
        rowMap[row.component_id] = row;
        valueMap[row.component_id] = row.draft_value ?? row.content_value ?? valueMap[row.component_id] ?? '';
      });
      setRows(rowMap);
      setValues(valueMap);

      // Make sure every built-in section has a record so it can be reordered or hidden
      let sectionRecords = sectionPage.items || [];
      const missing = (definition?.sections || []).filter(
        (s) => !sectionRecords.some((r) => r.section_key === s.id && !r.is_custom)
      );
      if (missing.length) {
        const created = await base44.entities.PageSection.bulkCreate(
          missing.map((section, index) => ({
            page_id: page.page_id,
            section_key: section.id,
            label: section.label,
            is_custom: false,
            section_type: 'text',
            status: 'published',
            display_order: (definition?.sections || []).findIndex((s) => s.id === section.id) + 1
          }))
        );
        sectionRecords = [...sectionRecords, ...created];
      }
      if (active) {
        setSections(sectionRecords.sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0)));
        setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [page.page_id, reloadKey]);

  const invalidateSite = () => {
    queryClient.invalidateQueries({ queryKey: ['site-content'] });
    queryClient.invalidateQueries({ queryKey: ['page-sections', page.page_id] });
    queryClient.invalidateQueries({ queryKey: ['site-pages'] });
  };

  const persistContent = async (publish) => {
    setSaving(true);
    try {
      const creates = [];
      const updates = [];
      Object.entries(values).forEach(([key, value]) => {
        const field = definition?.sections.flatMap((s) => s.fields).find((f) => f.key === key);
        if (!field) return;
        const existing = rows[key];
        const wasPublished = existing?.status === 'published';
        if (existing) {
          updates.push({
            id: existing.id,
            draft_value: value,
            ...(publish ? { content_value: value, status: 'published' } : wasPublished ? {} : { status: 'draft' })
          });
        } else {
          creates.push({
            page_id: page.page_id,
            component_id: key,
            content_type: field.type === 'image' ? 'image' : field.type === 'video' ? 'video' : field.type === 'link' ? 'link' : 'text',
            label: field.label,
            section: field.section,
            content_value: value,
            draft_value: value,
            status: publish ? 'published' : 'draft'
          });
        }
      });
      if (creates.length) await base44.entities.EditableContent.bulkCreate(creates);
      if (updates.length) await base44.entities.EditableContent.bulkUpdate(updates);

      const { id, created_date, updated_date, created_by_id, ...metaData } = meta;
      await base44.entities.SitePage.update(id, publish ? { ...metaData, status: 'published' } : metaData);

      invalidateSite();
      toast.success(publish ? 'Published — live on the website' : 'Draft saved');
      setPreviewKey((k) => k + 1);
      setReloadKey((k) => k + 1);
    } catch (error) {
      toast.error(error.message || 'Could not save');
    } finally {
      setSaving(false);
    }
  };

  const saveSection = async (section, patch) => {
    const updated = { ...section, ...patch };
    setSections((prev) => prev.map((s) => (s.id === section.id ? updated : s)));
    await base44.entities.PageSection.update(section.id, patch);
    queryClient.invalidateQueries({ queryKey: ['page-sections', page.page_id] });
  };

  const onDragEnd = async (result) => {
    if (!result.destination) return;
    const ordered = [...sections];
    const [moved] = ordered.splice(result.source.index, 1);
    ordered.splice(result.destination.index, 0, moved);
    setSections(ordered);
    await base44.entities.PageSection.bulkUpdate(
      ordered.map((section, index) => ({ id: section.id, display_order: index + 1 }))
    );
    queryClient.invalidateQueries({ queryKey: ['page-sections', page.page_id] });
  };

  const duplicateSection = async (section) => {
    if (section.is_custom) {
      const { id, created_date, updated_date, created_by_id, ...data } = section;
      await base44.entities.PageSection.create({
        ...data,
        section_key: `${section.section_key}-copy-${Date.now()}`,
        label: `${section.label} (copy)`,
        display_order: (section.display_order ?? 0) + 0.5
      });
    } else {
      const sourceFields = (definition?.sections || []).find((s) => s.id === section.section_key)?.fields || [];
      const copies = sourceFields.map((field) => ({
        page_id: page.page_id,
        component_id: `${field.key}-copy-${Date.now()}`,
        content_type: 'text',
        content_value: values[field.key] ?? field.default,
        draft_value: values[field.key] ?? field.default,
        label: `${field.label} (copy)`,
        section: field.section,
        status: 'published'
      }));
      if (copies.length) await base44.entities.EditableContent.bulkCreate(copies);
      toast.success('Section duplicated');
    }
    queryClient.invalidateQueries({ queryKey: ['page-sections', page.page_id] });
  };

  const deleteSection = async (section) => {
    if (!window.confirm(`Delete the “${section.label}” section?`)) return;
    await base44.entities.PageSection.delete(section.id);
    setSections((prev) => prev.filter((s) => s.id !== section.id));
    queryClient.invalidateQueries({ queryKey: ['page-sections', page.page_id] });
    toast.success('Section deleted');
  };

  const addSection = async (template) => {
    const created = await base44.entities.PageSection.create({
      page_id: page.page_id,
      section_key: `custom-${template.type}-${Date.now()}`,
      label: template.label,
      is_custom: true,
      section_type: template.type,
      heading: template.label,
      body: '',
      align: 'center',
      columns: 2,
      spacing: 'md',
      status: 'published',
      display_order: sections.length + 1
    });
    setSections((prev) => [...prev, created]);
    setOpenSections((prev) => ({ ...prev, [created.id]: true }));
    setAddOpen(false);
    toast.success('Section added');
  };

  const pageUrl =
    meta.page_type === 'custom'
      ? `/p/${(meta.slug || '').replace(/^\//, '')}`
      : meta.slug && meta.slug !== '/'
        ? meta.slug
        : '/';

  if (loading) {
    return <div className="text-zinc-500 text-sm py-8">Loading page content…</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="text-zinc-400" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h2 className="text-xl font-black text-white uppercase tracking-tight">{meta.name}</h2>
            <p className="text-xs text-zinc-500">{pageUrl}</p>
          </div>
          <span
            className={`text-[10px] font-bold uppercase px-2 py-1 ${
              meta.status === 'published' ? 'bg-green-900/40 text-green-400' : 'bg-yellow-900/40 text-yellow-400'
            }`}
          >
            {meta.status}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="text-black" onClick={() => setPreviewKey((k) => k + 1)}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh preview
          </Button>
          <Button variant="outline" size="sm" className="text-black" asChild>
            <a href={pageUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4 mr-2" />
              View page
            </a>
          </Button>
          <Button variant="outline" size="sm" className="text-black" onClick={() => persistContent(false)} disabled={saving}>
            <Save className="w-4 h-4 mr-2" />
            Save draft
          </Button>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700" onClick={() => persistContent(true)} disabled={saving}>
            {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Globe className="w-4 h-4 mr-2" />}
            Publish
          </Button>
        </div>
      </div>

      <div className="grid xl:grid-cols-[1fr_420px] gap-6 items-start">
        <div className="space-y-4">
          <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="sections">
              {(provided) => (
                <div ref={provided.innerRef} {...provided.droppableProps} className="space-y-3">
                  {sections.map((section, index) => {
                    const fieldDefs = section.is_custom
                      ? ADMIN_FIELDS
                      : (definition?.sections || []).find((s) => s.id === section.section_key)?.fields || [];
                    const isOpen = openSections[section.id];
                    return (
                      <Draggable key={section.id} draggableId={section.id} index={index}>
                        {(dragProvided) => (
                          <div
                            ref={dragProvided.innerRef}
                            {...dragProvided.draggableProps}
                            className={`border ${section.hidden ? 'border-zinc-800 bg-zinc-950 opacity-60' : 'border-zinc-800 bg-zinc-900/40'}`}
                          >
                            <div className="flex items-center gap-3 p-3">
                              <span {...dragProvided.dragHandleProps} className="text-zinc-600 cursor-grab">
                                <GripVertical className="w-4 h-4" />
                              </span>
                              <button
                                className="flex-1 flex items-center gap-2 text-left"
                                onClick={() => setOpenSections((prev) => ({ ...prev, [section.id]: !prev[section.id] }))}
                              >
                                {isOpen ? <ChevronDown className="w-4 h-4 text-zinc-500" /> : <ChevronRight className="w-4 h-4 text-zinc-500" />}
                                <span className="text-sm font-bold text-white">{section.label}</span>
                                {section.is_custom && (
                                  <span className="text-[10px] uppercase text-blue-400 border border-blue-900 px-1.5">custom</span>
                                )}
                              </button>
                              <button
                                className="text-zinc-500 hover:text-white"
                                title={section.hidden ? 'Show section' : 'Hide section'}
                                onClick={() => saveSection(section, { hidden: !section.hidden })}
                              >
                                {section.hidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                              </button>
                              <button className="text-zinc-500 hover:text-white" title="Duplicate" onClick={() => duplicateSection(section)}>
                                <Copy className="w-4 h-4" />
                              </button>
                              <button className="text-zinc-500 hover:text-red-400" title="Delete" onClick={() => deleteSection(section)}>
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            {isOpen && (
                              <div className="border-t border-zinc-800 p-4 grid md:grid-cols-2 gap-4">
                                {section.is_custom && (
                                  <div className="md:col-span-2">
                                    <FieldInput
                                      field={{ key: 'label', label: 'Section name (admin only)', type: 'text' }}
                                      value={section.label}
                                      onChange={(value) => saveSection(section, { label: value })}
                                    />
                                  </div>
                                )}
                                {fieldDefs.map((field) => (
                                  <div key={field.key} className={field.wide || field.type === 'textarea' ? 'md:col-span-2' : ''}>
                                    <FieldInput
                                      field={field}
                                      value={section.is_custom ? section[field.key] : values[field.key]}
                                      onChange={(value) =>
                                        section.is_custom
                                          ? saveSection(section, { [field.key]: value })
                                          : setValues((prev) => ({ ...prev, [field.key]: value }))
                                      }
                                    />
                                  </div>
                                ))}
                                {!section.is_custom && (
                                  <p className="md:col-span-2 text-[11px] text-zinc-500">
                                    Click Save draft or Publish above to apply these changes to the website.
                                  </p>
                                )}
                              </div>
                            )}
                          </div>
                        )}
                      </Draggable>
                    );
                  })}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>

          <Button variant="outline" className="text-black w-full border-dashed" onClick={() => setAddOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add a section
          </Button>

          {/* Page settings + SEO */}
          <div className="border border-zinc-800 p-4 space-y-4">
            <h3 className="text-sm font-black text-white uppercase tracking-wider">Page settings & SEO</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <FieldInput field={{ key: 'name', label: 'Page name', type: 'text' }} value={meta.name} onChange={(v) => setMeta({ ...meta, name: v })} />
              <FieldInput field={{ key: 'slug', label: 'URL slug', type: 'text', help: 'Changing this creates a redirect from the old address' }} value={meta.slug} onChange={(v) => setMeta({ ...meta, slug: v })} />
              <FieldInput field={{ key: 'title', label: 'Page title', type: 'text' }} value={meta.title} onChange={(v) => setMeta({ ...meta, title: v })} />
              <FieldInput field={{ key: 'subtitle', label: 'Page subtitle', type: 'text' }} value={meta.subtitle} onChange={(v) => setMeta({ ...meta, subtitle: v })} />
              <FieldInput field={{ key: 'seo_title', label: 'SEO title', type: 'text' }} value={meta.seo_title} onChange={(v) => setMeta({ ...meta, seo_title: v })} />
              <FieldInput field={{ key: 'seo_description', label: 'Meta description', type: 'text' }} value={meta.seo_description} onChange={(v) => setMeta({ ...meta, seo_description: v })} />
              <FieldInput field={{ key: 'og_image', label: 'Social sharing image', type: 'image' }} value={meta.og_image} onChange={(v) => setMeta({ ...meta, og_image: v })} />
              <FieldInput field={{ key: 'canonical_url', label: 'Canonical URL', type: 'text' }} value={meta.canonical_url} onChange={(v) => setMeta({ ...meta, canonical_url: v })} />
              <FieldInput field={{ key: 'redirect_from', label: 'Redirect from (old URL)', type: 'text' }} value={meta.redirect_from} onChange={(v) => setMeta({ ...meta, redirect_from: v })} />
              <div className="flex items-center justify-between border border-zinc-800 px-3 py-2.5">
                <span className="text-sm text-zinc-300">Hide from search engines</span>
                <Switch checked={meta.no_index === true} onCheckedChange={(v) => setMeta({ ...meta, no_index: v })} />
              </div>
              <div className="flex items-center justify-between border border-zinc-800 px-3 py-2.5">
                <span className="text-sm text-zinc-300">Show in navigation</span>
                <Switch checked={meta.show_in_nav !== false} onCheckedChange={(v) => setMeta({ ...meta, show_in_nav: v })} />
              </div>
              <div className="flex items-center justify-between border border-zinc-800 px-3 py-2.5">
                <span className="text-sm text-zinc-300">Page published</span>
                <Switch
                  checked={meta.status === 'published'}
                  onCheckedChange={(v) => setMeta({ ...meta, status: v ? 'published' : 'draft' })}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Live preview */}
        <div className="border border-zinc-800 bg-zinc-950 sticky top-4">
          <div className="flex items-center justify-between px-3 py-2 border-b border-zinc-800">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Live preview</span>
            <a href={pageUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 hover:text-blue-300">
              Open in new tab
            </a>
          </div>
          <iframe
            key={previewKey}
            src={`${pageUrl}${pageUrl.includes('?') ? '&' : '?'}preview=${previewKey}`}
            title="Page preview"
            className="w-full h-[70vh] bg-white"
          />
        </div>
      </div>

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="bg-zinc-950 border-zinc-800 text-white max-w-lg">
          <DialogHeader>
            <DialogTitle>Add a section</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-2">
            {SECTION_TEMPLATES.map((template) => (
              <button
                key={template.type}
                onClick={() => addSection(template)}
                className="text-left px-3 py-3 border border-zinc-800 hover:border-blue-500 text-sm text-zinc-300"
              >
                {template.label}
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}