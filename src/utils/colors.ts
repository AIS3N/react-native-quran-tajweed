import type { TajweedColorMap, TajweedRule } from '../types';

export const DEFAULT_TAJWEED_COLORS: TajweedColorMap = {
  // Cosmetic — subtle grey
  ham_wasl: '#B0B0B0',
  laam_shamsiyah: '#B0B0B0',
  slnt: '#B0B0B0',

  // Madd — orange → red spectrum (short to long)
  madda_normal: '#FFC14D',
  madda_permissible: '#FF8C00',
  madda_obligatory: '#FF5722',
  madda_necessary: '#E53935',

  // Qalqalah — turquoise
  qalaqah: '#40E0D0',

  // Ghunnah / ikhfa / idgham — green family
  ghunnah: '#4CAF50',
  ikhafa: '#66BB6A',
  ikhafa_shafawi: '#81C784',
  idgham_ghunnah: '#4CAF50',
  idgham_wo_ghunnah: '#9E9E9E',
  idgham_shafawi: '#43A047',
  iqlab: '#26A69A',
  idgham_mutajanisayn: '#7E57C2',
  idgham_mutaqaribayn: '#5C6BC0',

  // Tafkhim / tarqiq — tafkhim blue to match the QPC V4 tajweed font scheme
  tafkhim: '#007EFF', // blue
  tarqiq: null, // null = no annotation (standard mushaf convention)
};

// Priority for resolving a single display color when a segment carries multiple
// rules. Earlier = higher priority. Madd and qalqalah outrank tafkhim; tafkhim
// outranks the noon/tanwin (nasal) rules so a heavy consonant inside an ikhfa/
// idgham span shows tafkhim (blue) on the letter while the tanwin keeps its
// nasal color (the tanwin never carries tafkhim — see tafkhim pipeline). tarqiq
// is last and defaults to null.
export const RULE_PRIORITY: TajweedRule[] = [
  'madda_necessary',
  'madda_obligatory',
  'madda_permissible',
  'madda_normal',
  'qalaqah',
  'tafkhim',
  'iqlab',
  'idgham_ghunnah',
  'idgham_shafawi',
  'idgham_wo_ghunnah',
  'idgham_mutajanisayn',
  'idgham_mutaqaribayn',
  'ikhafa',
  'ikhafa_shafawi',
  'ghunnah',
  'ham_wasl',
  'laam_shamsiyah',
  'slnt',
  'tarqiq',
];

/**
 * Resolve the single display color for a segment that may carry multiple rules.
 * Returns the first rule in priority order that maps to a non-null color, or
 * null if none do (e.g. plain text, or tarqiq with its default null color).
 */
export function resolveColor(
  rules: TajweedRule[],
  colorMap: TajweedColorMap = DEFAULT_TAJWEED_COLORS,
): string | null {
  for (const rule of RULE_PRIORITY) {
    if (rules.includes(rule)) {
      const c = colorMap[rule];
      if (c != null) return c;
    }
  }
  return null;
}

/** Merge a partial override onto the default color map. */
export function mergeColorMap(
  override?: Partial<TajweedColorMap>,
): TajweedColorMap {
  return override
    ? { ...DEFAULT_TAJWEED_COLORS, ...override }
    : DEFAULT_TAJWEED_COLORS;
}
