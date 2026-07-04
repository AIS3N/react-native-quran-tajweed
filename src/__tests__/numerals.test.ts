import { toArabicNumber, verseEndMarker } from '../utils/numerals';

describe('toArabicNumber', () => {
  it('converts single digits', () => {
    expect(toArabicNumber(0)).toBe('٠');
    expect(toArabicNumber(7)).toBe('٧');
  });
  it('converts multi-digit numbers', () => {
    expect(toArabicNumber(286)).toBe('٢٨٦');
  });
});

describe('verseEndMarker', () => {
  it('wraps the number in the end-of-ayah ornament', () => {
    expect(verseEndMarker(1)).toBe('۝١');
  });
});
