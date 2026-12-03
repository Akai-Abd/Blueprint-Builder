import { Option } from '@/types/blueprint';
import { allTechnologies } from '@/data/options/technologies';
import { featureOptions } from '@/data/options/features';
import { integrationOptions } from '@/data/options/integrations';
import { qualityOptions } from '@/data/options/quality';

const OPTION_BY_ID = new Map<string, Option>();
for (const opt of [
  ...allTechnologies,
  ...featureOptions,
  ...integrationOptions,
  ...Object.values(qualityOptions).flat(),
]) {
  if (!OPTION_BY_ID.has(opt.id)) {
    OPTION_BY_ID.set(opt.id, opt);
  }
}

export function formatSlug(val: string | null | undefined): string {
  if (!val) return '';
  return val.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function lookupOption(id: string): Option | undefined {
  return OPTION_BY_ID.get(id);
}

export function lookupName(id: string): string {
  return OPTION_BY_ID.get(id)?.name ?? formatSlug(id);
}

export function lookupIcon(id: string, fallback = '📦'): string {
  return OPTION_BY_ID.get(id)?.icon ?? fallback;
}
