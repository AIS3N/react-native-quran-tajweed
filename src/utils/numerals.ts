// Convert a Western number to Arabic-Indic digits (used for verse-end markers).
const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

export function toArabicNumber(n: number): string {
  return String(n)
    .split('')
    .map((d) => ARABIC_DIGITS[Number(d)] ?? d)
    .join('');
}

// U+06DD END OF AYAH wraps the number in the ornate verse marker on most fonts.
export function verseEndMarker(n: number): string {
  return `۝${toArabicNumber(n)}`;
}
