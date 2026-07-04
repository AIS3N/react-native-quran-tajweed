import type { TajweedRule, TajweedSegment } from '../types';
import { SURAH_DATA } from '../data/registry';
// index.json ships the rule legend (code → name) so data and package never drift.
import indexData from '../data/index.json';

type RawSegment = [string, number[]];
type AyahEntry = { ayah: number; s: RawSegment[] };
type SurahFile = { surah: number; ayahs: AyahEntry[] };

const LEGEND = indexData.legend as TajweedRule[];
const SURAHS = indexData.surahs as Record<string, { ayahs: number }>;

const decode = (codes: number[]): TajweedRule[] => codes.map((c) => LEGEND[c]);

/** Number of ayahs in a surah, or null if the surah number is invalid. */
export function getSurahAyahCount(surah: number): number | null {
  return SURAHS[String(surah)]?.ayahs ?? null;
}

/**
 * Tajweed segments for one ayah, or null if surah/ayah is out of range.
 * Synchronous: the underlying surah file is require()'d (and cached) on first
 * access, so this is safe to call directly in render without async boilerplate.
 */
export function getAyahSegments(
  surah: number,
  ayah: number,
): TajweedSegment[] | null {
  const loader = SURAH_DATA[surah];
  if (!loader) return null;
  const data = loader() as SurahFile;
  const entry = data.ayahs.find((a) => a.ayah === ayah);
  if (!entry) return null;
  return entry.s.map(([text, codes]) => ({ text, rules: decode(codes) }));
}

/**
 * Plain verse text — the SAME normalized text the tajweed view renders. Use for
 * blur-mode placeholders, accessibility labels, and search.
 */
export function getAyahText(surah: number, ayah: number): string | null {
  const segs = getAyahSegments(surah, ayah);
  return segs ? segs.map((s) => s.text).join('') : null;
}

/** All segments for a surah, ayah by ayah. */
export function getSurahSegments(
  surah: number,
): { ayah: number; segments: TajweedSegment[] }[] | null {
  const loader = SURAH_DATA[surah];
  if (!loader) return null;
  const data = loader() as SurahFile;
  return data.ayahs.map((entry) => ({
    ayah: entry.ayah,
    segments: entry.s.map(([text, codes]) => ({ text, rules: decode(codes) })),
  }));
}
