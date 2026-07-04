import {
  getAyahSegments,
  getAyahText,
  getSurahSegments,
  getSurahAyahCount,
} from '../utils/data';
import { DEFAULT_TAJWEED_COLORS } from '../utils/colors';
import type { TajweedRule } from '../types';

const VALID_RULES = new Set(Object.keys(DEFAULT_TAJWEED_COLORS));

describe('getAyahSegments', () => {
  it('returns segments for a valid ayah', () => {
    const segs = getAyahSegments(1, 1);
    expect(segs).not.toBeNull();
    expect(segs!.length).toBeGreaterThan(0);
    expect(segs![0]).toEqual({ text: 'بِسْمِ ', rules: [] });
  });

  it('decodes every code to a known rule name', () => {
    for (const surah of [1, 2, 36, 114]) {
      const all = getSurahSegments(surah)!;
      for (const { segments } of all) {
        for (const seg of segments) {
          for (const rule of seg.rules) {
            expect(VALID_RULES.has(rule)).toBe(true);
          }
        }
      }
    }
  });

  it('annotates the ra in al-Fatiha 1:1 as tafkhim', () => {
    const segs = getAyahSegments(1, 1)!;
    const ra = segs.find((s) => s.text.includes('ر'));
    expect(ra?.rules).toContain<TajweedRule>('tafkhim');
  });

  it('returns null for out-of-range surah and ayah', () => {
    expect(getAyahSegments(200, 1)).toBeNull();
    expect(getAyahSegments(1, 999)).toBeNull();
    expect(getAyahSegments(0, 1)).toBeNull();
  });
});

describe('getAyahText', () => {
  it('reconstructs the full verse text from segments', () => {
    const text = getAyahText(1, 1)!;
    // Avoid fragile diacritic literals; assert structural identity instead.
    expect(text.startsWith('بِسْمِ')).toBe(true);
    expect(text).toBe(getAyahSegments(1, 1)!.map((s) => s.text).join(''));
  });
  it('matches the concatenation of segment texts', () => {
    const segs = getAyahSegments(2, 255)!;
    expect(getAyahText(2, 255)).toBe(segs.map((s) => s.text).join(''));
  });
  it('returns null out of range', () => {
    expect(getAyahText(200, 1)).toBeNull();
  });
});

describe('getSurahAyahCount', () => {
  it('returns the correct counts', () => {
    expect(getSurahAyahCount(1)).toBe(7);
    expect(getSurahAyahCount(2)).toBe(286);
    expect(getSurahAyahCount(114)).toBe(6);
  });
  it('returns null for invalid surah', () => {
    expect(getSurahAyahCount(200)).toBeNull();
  });
});

describe('getSurahSegments', () => {
  it('returns every ayah of a surah', () => {
    const s = getSurahSegments(114)!;
    expect(s.length).toBe(6);
    expect(s[0].ayah).toBe(1);
  });
  it('returns null for invalid surah', () => {
    expect(getSurahSegments(200)).toBeNull();
  });
});
