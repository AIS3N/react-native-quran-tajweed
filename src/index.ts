// Components
export { QuranVerse } from './components/QuranVerse';
export { QuranSurah } from './components/QuranSurah';
export { QuranWord } from './components/QuranWord';

// Utilities
export {
  getAyahSegments,
  getAyahText,
  getSurahSegments,
  getSurahAyahCount,
} from './utils/data';
export {
  DEFAULT_TAJWEED_COLORS,
  RULE_PRIORITY,
  resolveColor,
  mergeColorMap,
} from './utils/colors';
export { toArabicNumber, verseEndMarker } from './utils/numerals';

// Types
export type {
  TajweedRule,
  TajweedSegment,
  TajweedColorMap,
  QuranVerseProps,
  QuranSurahProps,
  QuranWordProps,
} from './types';
