import { useEffect, useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  Pressable,
  ActivityIndicator,
  Alert,
  Image,
  Modal,
  Platform,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import * as ExpoImagePicker from 'expo-image-picker';
import Toast from 'react-native-toast-message';
import { TopBar, Button, Input, Textarea, Label } from '@/components/kit';
import { AdminScrollPage } from '@/components/admin/AdminScrollPage';
import { useRequireAdmin } from '@/hooks/useRequireAdmin';
import { useLanguage } from '@/providers/I18nProvider';
import { societyContent, type ContentSection, type ContentBlock } from '@/data/societyContent';
import { studyImages, resolveStudyImage } from '@/data/studyImages';
import { supabase } from '@/lib/supabase';
import type { Json } from '@/types/database';
import { colors, theme } from '@/theme';

const DEFAULT_SECTIONS: ContentSection[] = [
  { heading: 'Rubrik', blocks: [{ type: 'p', text: '' }] },
];

const IMAGE_OPTIONS = Object.keys(studyImages);

function imageLabel(src: string): string {
  const file = src.split('/').pop() ?? src;
  return file.replace(/\.(png|jpg|jpeg)$/i, '').replace(/-/g, ' ');
}

function replaceAt<T>(arr: T[], index: number, value: T): T[] {
  const next = arr.slice();
  next[index] = value;
  return next;
}

function removeAt<T>(arr: T[], index: number): T[] {
  return arr.filter((_, i) => i !== index);
}

function move<T>(arr: T[], index: number, dir: -1 | 1): T[] {
  const target = index + dir;
  if (target < 0 || target >= arr.length) return arr;
  const next = arr.slice();
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

function newBlock(type: ContentBlock['type']): ContentBlock {
  switch (type) {
    case 'heading':
      return { type: 'heading', text: '', level: 3 };
    case 'ul':
      return { type: 'ul', items: [''] };
    case 'ol':
      return { type: 'ol', items: [''] };
    case 'callout':
      return { type: 'callout', text: '', variant: 'info' };
    case 'quote':
      return { type: 'quote', text: '' };
    case 'image':
      return { type: 'image', src: '', alt: '', caption: '' };
    default:
      return { type: 'p', text: '' };
  }
}

function blockTypeLabel(type: ContentBlock['type']): string {
  switch (type) {
    case 'heading':
      return 'Rubrik';
    case 'ul':
      return 'Punktlista';
    case 'ol':
      return 'Numrerad lista';
    case 'callout':
      return 'Faktaruta';
    case 'quote':
      return 'Citat';
    case 'image':
      return 'Bild';
    default:
      return 'Text';
  }
}

const CALLOUT_VARIANTS: { key: 'info' | 'tip' | 'warning'; label: string }[] = [
  { key: 'info', label: 'Bra att veta' },
  { key: 'tip', label: 'Tips' },
  { key: 'warning', label: 'Viktigt' },
];

const FORMAT_OPTIONS: { type: ContentBlock['type']; label: string }[] = [
  { type: 'p', label: 'Text' },
  { type: 'heading', label: 'Rubrik' },
  { type: 'ul', label: 'Punktlista' },
  { type: 'ol', label: 'Numrerad lista' },
  { type: 'callout', label: 'Faktaruta' },
  { type: 'quote', label: 'Citat' },
  { type: 'image', label: 'Bild' },
];

/** Small pill toggle used for format/variant choices. */
function ChoicePill({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className={`rounded-full border px-3 py-1.5 active:opacity-80 ${
        active ? 'border-primary bg-primary' : 'border-border bg-card'
      }`}
    >
      <Text
        className={`text-xs font-semibold ${active ? 'text-primary-foreground' : 'text-muted-foreground'}`}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function TextControl({
  label,
  onPress,
  disabled,
  danger,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  danger?: boolean;
}) {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      className={`rounded-lg px-2.5 py-1.5 active:opacity-70 ${disabled ? 'opacity-30' : ''} ${
        danger ? 'bg-destructive/10' : 'bg-muted/80'
      }`}
    >
      <Text
        className={`text-xs font-semibold ${danger ? 'text-destructive' : 'text-muted-foreground'}`}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function RowControls({
  onUp,
  onDown,
  onDelete,
  canUp,
  canDown,
}: {
  onUp: () => void;
  onDown: () => void;
  onDelete: () => void;
  canUp: boolean;
  canDown: boolean;
}) {
  return (
    <View className="flex-row items-center gap-1.5">
      <TextControl label="Upp" onPress={onUp} disabled={!canUp} />
      <TextControl label="Ner" onPress={onDown} disabled={!canDown} />
      <TextControl label="Ta bort" onPress={onDelete} danger />
    </View>
  );
}

async function uploadStudyImage(uri: string, mimeType?: string): Promise<string> {
  const res = await fetch(uri);
  const blob = await res.blob();
  const contentType = mimeType || blob.type || 'image/jpeg';
  const ext = contentType.split('/')[1]?.split('+')[0] || 'jpg';
  const path = `uploads/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error } = await supabase.storage
    .from('study-images')
    .upload(path, blob, { contentType, upsert: false });
  if (error) throw error;

  const { data } = supabase.storage.from('study-images').getPublicUrl(path);
  return data.publicUrl;
}

function ImageChooser({
  visible,
  current,
  onSelect,
  onClose,
}: {
  visible: boolean;
  current?: string;
  onSelect: (src: string) => void;
  onClose: () => void;
}) {
  const [uploading, setUploading] = useState(false);
  const isUploaded = !!current && /^https?:\/\//i.test(current);

  async function handleUpload() {
    const result = await ExpoImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.85,
    });
    if (result.canceled || !result.assets?.[0]) return;
    const asset = result.assets[0];
    setUploading(true);
    try {
      const url = await uploadStudyImage(asset.uri, asset.mimeType);
      onSelect(url);
      Toast.show({ type: 'success', text1: 'Bild uppladdad' });
      onClose();
    } catch (e) {
      Toast.show({
        type: 'error',
        text1: 'Uppladdning misslyckades',
        text2: e instanceof Error ? e.message : undefined,
      });
    } finally {
      setUploading(false);
    }
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View className="flex-1 items-center justify-center p-6">
        <Pressable className="absolute inset-0 bg-black/50" onPress={onClose} />
        <View
          className="relative max-h-[82%] w-full rounded-3xl bg-card p-5"
          style={{ maxWidth: 440, ...theme.shadow.lg }}
        >
          <Text className="mb-4 text-center text-lg font-bold text-foreground">Välj bild</Text>
          <Button className="mb-4" loading={uploading} onPress={handleUpload}>
            Ladda upp egen bild
          </Button>
          <Text className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Befintliga bilder
          </Text>
          <ScrollView contentContainerClassName="gap-2 pb-2">
            {isUploaded ? (
              <View className="flex-row items-center gap-3 rounded-xl border border-primary bg-primary/5 p-2">
                <Image
                  source={{ uri: current }}
                  style={{ width: 56, height: 56, borderRadius: 10 }}
                  resizeMode="cover"
                />
                <Text className="flex-1 text-sm font-medium text-foreground">Uppladdad bild</Text>
              </View>
            ) : null}
            {IMAGE_OPTIONS.map((src) => {
              const selected = src === current;
              return (
                <Pressable
                  key={src}
                  onPress={() => {
                    onSelect(src);
                    onClose();
                  }}
                  className={`flex-row items-center gap-3 rounded-xl border p-2 active:opacity-80 ${
                    selected ? 'border-primary bg-primary/5' : 'border-border bg-muted/20'
                  }`}
                >
                  <Image
                    source={resolveStudyImage(src)}
                    style={{ width: 56, height: 56, borderRadius: 10 }}
                    resizeMode="cover"
                  />
                  <Text className="flex-1 text-sm font-medium capitalize text-foreground">
                    {imageLabel(src)}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
          <Button variant="outline" className="mt-3" onPress={onClose}>
            Stäng
          </Button>
        </View>
      </View>
    </Modal>
  );
}

function BlockEditor({
  block,
  index,
  total,
  onChange,
  onMove,
  onDelete,
}: {
  block: ContentBlock;
  index: number;
  total: number;
  onChange: (b: ContentBlock) => void;
  onMove: (dir: -1 | 1) => void;
  onDelete: () => void;
}) {
  const [pickerOpen, setPickerOpen] = useState(false);

  return (
    <View className="gap-3 rounded-xl border border-border/30 bg-white p-4">
      <View className="flex-row items-center justify-between gap-3">
        <View className="rounded-md bg-primary/10 px-2.5 py-1">
          <Text className="text-[11px] font-bold uppercase tracking-wide text-primary">
            {blockTypeLabel(block.type)}
          </Text>
        </View>
        <RowControls
          onUp={() => onMove(-1)}
          onDown={() => onMove(1)}
          onDelete={onDelete}
          canUp={index > 0}
          canDown={index < total - 1}
        />
      </View>

      {block.type === 'p' ? (
        <View className="gap-2">
          <Textarea
            value={block.text ?? ''}
            onChangeText={(v) => onChange({ ...block, text: v })}
            placeholder="Skriv stycketext…"
            className="min-h-[100px] border-0 bg-muted/30 shadow-none"
          />
          <Pressable
            onPress={() => onChange({ ...block, emphasis: !block.emphasis })}
            className="flex-row items-center gap-2 self-start active:opacity-70"
          >
            <View
              className={`h-5 w-5 items-center justify-center rounded-md border ${
                block.emphasis ? 'border-primary bg-primary' : 'border-border bg-card'
              }`}
            >
              {block.emphasis ? (
                <Text className="text-[11px] font-bold text-primary-foreground">✓</Text>
              ) : null}
            </View>
            <Text className="text-xs font-medium text-muted-foreground">
              Markera som viktig (fet text)
            </Text>
          </Pressable>
        </View>
      ) : null}

      {block.type === 'heading' ? (
        <View className="gap-3">
          <Input
            value={block.text ?? ''}
            onChangeText={(v) => onChange({ ...block, text: v })}
            placeholder="Rubriktext…"
          />
          <View className="flex-row items-center gap-2">
            <Text className="text-xs font-medium text-muted-foreground">Storlek:</Text>
            <ChoicePill
              label="Stor"
              active={(block.level ?? 3) === 2}
              onPress={() => onChange({ ...block, level: 2 })}
            />
            <ChoicePill
              label="Liten"
              active={(block.level ?? 3) === 3}
              onPress={() => onChange({ ...block, level: 3 })}
            />
          </View>
        </View>
      ) : null}

      {block.type === 'quote' ? (
        <Textarea
          value={block.text ?? ''}
          onChangeText={(v) => onChange({ ...block, text: v })}
          placeholder="Citattext…"
          className="min-h-[80px] border-0 bg-muted/30 shadow-none"
        />
      ) : null}

      {block.type === 'callout' ? (
        <View className="gap-3">
          <View className="flex-row flex-wrap items-center gap-2">
            <Text className="text-xs font-medium text-muted-foreground">Typ:</Text>
            {CALLOUT_VARIANTS.map((v) => (
              <ChoicePill
                key={v.key}
                label={v.label}
                active={(block.variant ?? 'info') === v.key}
                onPress={() => onChange({ ...block, variant: v.key })}
              />
            ))}
          </View>
          <Textarea
            value={block.text ?? ''}
            onChangeText={(v) => onChange({ ...block, text: v })}
            placeholder="Text i faktarutan…"
            className="min-h-[80px] border-0 bg-muted/30 shadow-none"
          />
        </View>
      ) : null}

      {block.type === 'ul' || block.type === 'ol' ? (
        <View className="gap-2">
          {(block.items ?? []).map((item, i) => (
            <View key={i} className="flex-row items-center gap-2">
              <Text className="w-5 text-center text-xs font-semibold text-muted-foreground">
                {block.type === 'ol' ? `${i + 1}.` : '·'}
              </Text>
              <Input
                value={item}
                onChangeText={(v) =>
                  onChange({ ...block, items: replaceAt(block.items ?? [], i, v) })
                }
                placeholder={`Punkt ${i + 1}`}
                className="flex-1"
              />
              <Pressable
                onPress={() => onChange({ ...block, items: removeAt(block.items ?? [], i) })}
                className="rounded-lg bg-destructive/10 px-2.5 py-2"
              >
                <Text className="text-xs font-semibold text-destructive">×</Text>
              </Pressable>
            </View>
          ))}
          <Button
            variant="outline"
            size="sm"
            className="self-start"
            onPress={() => onChange({ ...block, items: [...(block.items ?? []), ''] })}
          >
            + Lägg till punkt
          </Button>
        </View>
      ) : null}

      {block.type === 'image' ? (
        <View className="gap-3">
          <Pressable
            onPress={() => setPickerOpen(true)}
            className="flex-row items-center gap-3 rounded-xl border border-border/50 bg-muted/20 p-3 active:opacity-80"
          >
            {block.src && resolveStudyImage(block.src) ? (
              <Image
                source={resolveStudyImage(block.src)}
                style={{ width: 56, height: 56, borderRadius: 10 }}
                resizeMode="cover"
              />
            ) : (
              <View className="h-14 w-14 items-center justify-center rounded-[10px] bg-muted">
                <Text className="text-xs text-muted-foreground">Bild</Text>
              </View>
            )}
            <Text className="flex-1 text-sm font-medium text-foreground">
              {!block.src
                ? 'Välj en bild…'
                : /^https?:\/\//i.test(block.src)
                  ? 'Uppladdad bild'
                  : imageLabel(block.src)}
            </Text>
            <Text className="text-sm text-primary">Välj</Text>
          </Pressable>
          <Input
            value={block.alt ?? ''}
            onChangeText={(v) => onChange({ ...block, alt: v })}
            placeholder="Alt-text (beskrivning för skärmläsare)"
          />
          <Input
            value={block.caption ?? ''}
            onChangeText={(v) => onChange({ ...block, caption: v })}
            placeholder="Bildtext (valfri)"
          />
          <ImageChooser
            visible={pickerOpen}
            current={block.src}
            onSelect={(src) => onChange({ ...block, src })}
            onClose={() => setPickerOpen(false)}
          />
        </View>
      ) : null}
    </View>
  );
}

function SectionEditor({
  section,
  index,
  total,
  onChange,
  onMove,
  onDelete,
}: {
  section: ContentSection;
  index: number;
  total: number;
  onChange: (s: ContentSection) => void;
  onMove: (dir: -1 | 1) => void;
  onDelete: () => void;
}) {
  const blocks = section.blocks ?? [];

  function updateBlock(i: number, b: ContentBlock) {
    onChange({ ...section, blocks: replaceAt(blocks, i, b) });
  }
  function addBlock(type: ContentBlock['type']) {
    onChange({ ...section, blocks: [...blocks, newBlock(type)] });
  }

  return (
    <View className="web-content-panel gap-5 p-6">
      <View className="flex-row items-center justify-between gap-3">
        <Text className="text-sm font-bold uppercase tracking-wide text-primary">
          Avsnitt {index + 1}
        </Text>
        <RowControls
          onUp={() => onMove(-1)}
          onDown={() => onMove(1)}
          onDelete={onDelete}
          canUp={index > 0}
          canDown={index < total - 1}
        />
      </View>

      <View className="gap-2">
        <Label>Rubrik</Label>
        <Input
          value={section.heading ?? ''}
          onChangeText={(v) => onChange({ ...section, heading: v })}
          placeholder="Avsnittsrubrik"
        />
      </View>

      <View className="gap-3">
        {blocks.map((block, i) => (
          <BlockEditor
            key={i}
            block={block}
            index={i}
            total={blocks.length}
            onChange={(b) => updateBlock(i, b)}
            onMove={(dir) => onChange({ ...section, blocks: move(blocks, i, dir) })}
            onDelete={() => onChange({ ...section, blocks: removeAt(blocks, i) })}
          />
        ))}
      </View>

      <View className="gap-2 border-t border-border/30 pt-4">
        <Text className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          Lägg till innehåll
        </Text>
        <View className="flex-row flex-wrap gap-2">
          {FORMAT_OPTIONS.map((opt) => (
            <Button
              key={opt.type}
              variant="outline"
              size="sm"
              onPress={() => addBlock(opt.type)}
            >
              {`+ ${opt.label}`}
            </Button>
          ))}
        </View>
      </View>
    </View>
  );
}

export default function AdminContentEditScreen() {
  const { topicId, subIndex } = useLocalSearchParams<{ topicId: string; subIndex: string }>();
  const idx = parseInt(subIndex ?? '0', 10);
  const { ready } = useRequireAdmin();
  const { translations } = useLanguage();
  const topicLabel = translations.societyTopicsPage?.topics?.[topicId ?? '']?.title ?? topicId;
  const fallbackTitle =
    translations.societyTopicsPage?.topics?.[topicId ?? '']?.subtopics?.[idx] ??
    `Avsnitt ${idx + 1}`;

  const [title, setTitle] = useState('');
  const [sections, setSections] = useState<ContentSection[]>(DEFAULT_SECTIONS);
  const [published, setPublished] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!ready || !topicId) return;
    (async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('society_subtopics')
        .select('title, sections, is_published')
        .eq('topic_id', topicId)
        .eq('sub_index', idx)
        .maybeSingle();

      if (error && !error.message.includes('does not exist')) {
        Toast.show({ type: 'error', text1: error.message });
      }

      if (data) {
        setTitle(data.title);
        setSections((data.sections as unknown as ContentSection[]) ?? DEFAULT_SECTIONS);
        setPublished(data.is_published);
      } else {
        const bundled = societyContent[topicId]?.[idx];
        setTitle(bundled?.title ?? fallbackTitle);
        setSections(bundled?.sections ?? DEFAULT_SECTIONS);
        setPublished(true);
      }
      setLoading(false);
    })();
  }, [ready, topicId, idx, fallbackTitle]);

  function updateSection(i: number, s: ContentSection) {
    setSections((prev) => replaceAt(prev, i, s));
  }
  function addSection() {
    setSections((prev) => [...prev, { heading: '', blocks: [{ type: 'p', text: '' }] }]);
  }

  const handleSave = async () => {
    if (!topicId || !title.trim()) {
      Alert.alert('Titel krävs');
      return;
    }

    const hasText = (t: ContentBlock['type']) =>
      t === 'p' || t === 'heading' || t === 'callout' || t === 'quote';

    const cleaned: ContentSection[] = sections.map((s) => ({
      heading: s.heading?.trim() || undefined,
      blocks: (s.blocks ?? [])
        .map((b) => {
          if (b.type === 'ul' || b.type === 'ol') {
            return { ...b, items: (b.items ?? []).map((x) => x.trim()).filter(Boolean) };
          }
          if (hasText(b.type)) {
            return { ...b, text: b.text?.trim() ?? '' };
          }
          return b;
        })
        .filter((b) => {
          if (b.type === 'ul' || b.type === 'ol') return (b.items?.length ?? 0) > 0;
          if (b.type === 'image') return !!b.src;
          if (hasText(b.type)) return !!b.text?.trim();
          return true;
        }),
    }));

    setSaving(true);
    const { error } = await supabase.from('society_subtopics').upsert(
      {
        topic_id: topicId,
        sub_index: idx,
        title: title.trim(),
        sections: cleaned as unknown as Json,
        is_published: published,
      },
      { onConflict: 'topic_id,sub_index' },
    );
    setSaving(false);

    if (error) {
      Toast.show({ type: 'error', text1: 'Kunde inte spara', text2: error.message });
      return;
    }
    Toast.show({ type: 'success', text1: 'Kapitel sparat' });
  };

  const header = (
    <View className="px-1 pb-2">
      <TopBar
        title={`${topicLabel} · del ${idx + 1}`}
        onBack={() => router.back()}
        right={
          <Pressable
            onPress={() =>
              router.push(
                `/admin/content/${topicId}/${idx}/quiz` as '/admin/content/landet-sverige/0/quiz',
              )
            }
            hitSlop={8}
          >
            <Text className="text-sm font-semibold text-primary">Redigera quiz →</Text>
          </Pressable>
        }
      />
    </View>
  );

  const stickyFooter =
    Platform.OS === 'web' ? (
      <View
        className="border-t border-border/40 bg-white/95 px-4 py-4"
        style={
          Platform.OS === 'web'
            ? ({ position: 'sticky', bottom: 0, backdropFilter: 'blur(8px)' } as object)
            : undefined
        }
      >
        <View className="mx-auto w-full flex-row gap-3" style={{ maxWidth: 720 }}>
          <Button variant="outline" className="flex-1" onPress={addSection}>
            + Avsnitt
          </Button>
          <Button className="flex-[2]" loading={saving} onPress={handleSave}>
            Spara kapitel
          </Button>
        </View>
      </View>
    ) : (
      <View className="border-t border-border/40 bg-card px-4 py-4">
        <View className="gap-3">
          <Button variant="outline" onPress={addSection}>
            + Lägg till avsnitt
          </Button>
          <Button loading={saving} onPress={handleSave}>
            Spara kapitel
          </Button>
        </View>
      </View>
    );

  if (!ready || !topicId) {
    return (
      <AdminScrollPage
        header={<TopBar title="Redigera kapitel" onBack={() => router.back()} />}
      >
        <Text className="text-center text-muted-foreground">Laddar…</Text>
      </AdminScrollPage>
    );
  }

  if (loading) {
    return (
      <AdminScrollPage header={header}>
        <View className="items-center py-16">
          <ActivityIndicator color={colors.primary} />
        </View>
      </AdminScrollPage>
    );
  }

  return (
    <AdminScrollPage header={header} footer={stickyFooter}>
      <View className="mx-auto w-full gap-6" style={{ maxWidth: 720 }}>
        <View className="web-content-panel gap-5 p-6">
          <Text className="text-xs font-semibold uppercase tracking-[2px] text-muted-foreground">
            Kapitelinställningar
          </Text>
          <View className="gap-2">
            <Label>Kapiteltitel</Label>
            <Input value={title} onChangeText={setTitle} placeholder="Kapiteltitel" />
          </View>
          <Pressable
            className="flex-row items-center justify-between rounded-xl border border-border/40 bg-muted/20 px-4 py-3.5 active:opacity-80"
            onPress={() => setPublished((p) => !p)}
          >
            <View>
              <Text className="text-sm font-semibold text-foreground">Publicerad</Text>
              <Text className="mt-0.5 text-xs text-muted-foreground">
                {published ? 'Syns för användare' : 'Dolt utkast'}
              </Text>
            </View>
            <View
              className={`rounded-full px-4 py-1.5 ${published ? 'bg-primary' : 'bg-muted'}`}
            >
              <Text
                className={`text-xs font-bold ${published ? 'text-primary-foreground' : 'text-muted-foreground'}`}
              >
                {published ? 'Ja' : 'Nej'}
              </Text>
            </View>
          </Pressable>
        </View>

        {sections.map((section, i) => (
          <SectionEditor
            key={i}
            section={section}
            index={i}
            total={sections.length}
            onChange={(s) => updateSection(i, s)}
            onMove={(dir) => setSections((prev) => move(prev, i, dir))}
            onDelete={() =>
              Alert.alert('Ta bort avsnitt?', section.heading || `Avsnitt ${i + 1}`, [
                { text: 'Avbryt', style: 'cancel' },
                {
                  text: 'Ta bort',
                  style: 'destructive',
                  onPress: () => setSections((prev) => removeAt(prev, i)),
                },
              ])
            }
          />
        ))}

        {Platform.OS !== 'web' ? (
          <>
            <Button variant="outline" onPress={addSection}>
              + Lägg till avsnitt
            </Button>
            <Button loading={saving} onPress={handleSave}>
              Spara kapitel
            </Button>
          </>
        ) : null}
      </View>
    </AdminScrollPage>
  );
}
