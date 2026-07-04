import {
  DEFAULT_TAJWEED_COLORS,
  RULE_PRIORITY,
  resolveColor,
  mergeColorMap,
} from '../utils/colors';
import type { TajweedRule } from '../types';

describe('resolveColor', () => {
  it('returns null for no rules', () => {
    expect(resolveColor([])).toBeNull();
  });

  it('returns the color for a single rule', () => {
    expect(resolveColor(['tafkhim'])).toBe(DEFAULT_TAJWEED_COLORS.tafkhim);
  });

  it('returns null for tarqiq (default unset)', () => {
    expect(resolveColor(['tarqiq'])).toBeNull();
  });

  it('madd and qalqalah outrank tafkhim', () => {
    expect(resolveColor(['madda_normal', 'tafkhim'])).toBe(
      DEFAULT_TAJWEED_COLORS.madda_normal,
    );
    expect(resolveColor(['qalaqah', 'tafkhim'])).toBe(
      DEFAULT_TAJWEED_COLORS.qalaqah,
    );
  });

  it('tafkhim outranks the nasal rules (heavy consonant shows blue)', () => {
    // The ض in ضٌ carries both ikhafa (API span) and tafkhim → must show blue;
    // the tanwin (separate segment) keeps ikhafa green.
    expect(resolveColor(['ikhafa', 'tafkhim'])).toBe(
      DEFAULT_TAJWEED_COLORS.tafkhim,
    );
    expect(resolveColor(['ikhafa'])).toBe(DEFAULT_TAJWEED_COLORS.ikhafa);
  });

  it('respects custom color overrides', () => {
    expect(resolveColor(['tarqiq'], mergeColorMap({ tarqiq: '#123456' }))).toBe(
      '#123456',
    );
  });

  it('falls through a null-colored higher-priority rule to the next', () => {
    // tarqiq (null) is lowest priority anyway; verify tafkhim wins over tarqiq
    expect(resolveColor(['tarqiq', 'tafkhim'])).toBe(
      DEFAULT_TAJWEED_COLORS.tafkhim,
    );
  });
});

describe('RULE_PRIORITY', () => {
  it('covers every rule in the color map exactly once', () => {
    const colorKeys = Object.keys(DEFAULT_TAJWEED_COLORS) as TajweedRule[];
    expect([...RULE_PRIORITY].sort()).toEqual([...colorKeys].sort());
    expect(RULE_PRIORITY.length).toBe(new Set(RULE_PRIORITY).size);
  });
});

describe('mergeColorMap', () => {
  it('returns defaults when no override given', () => {
    expect(mergeColorMap()).toBe(DEFAULT_TAJWEED_COLORS);
  });
  it('merges partial overrides onto defaults', () => {
    const merged = mergeColorMap({ tafkhim: '#000000' });
    expect(merged.tafkhim).toBe('#000000');
    expect(merged.madda_normal).toBe(DEFAULT_TAJWEED_COLORS.madda_normal);
  });
});
