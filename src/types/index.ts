import type { StyleProp, TextStyle, ViewStyle } from 'react-native';
import type React from 'react';

export type TajweedRule =
  | 'ham_wasl'
  | 'laam_shamsiyah'
  | 'slnt'
  | 'madda_normal'
  | 'madda_permissible'
  | 'madda_obligatory'
  | 'madda_necessary'
  | 'qalaqah'
  | 'ghunnah'
  | 'ikhafa'
  | 'ikhafa_shafawi'
  | 'idgham_ghunnah'
  | 'idgham_wo_ghunnah'
  | 'idgham_shafawi'
  | 'iqlab'
  | 'idgham_mutajanisayn'
  | 'idgham_mutaqaribayn'
  | 'tafkhim'
  | 'tarqiq';

// A segment may carry more than one rule (e.g. a madd letter that is also
// tafkhim). `rules` is the full set; `resolveColor` picks the display color.
export type TajweedSegment = { text: string; rules: TajweedRule[] };

export type TajweedColorMap = Record<TajweedRule, string | null>;

export type QuranVerseProps = {
  surah: number;
  ayah: number;
  fontSize?: number; // default 28
  fontFamily?: string; // default 'Scheherazade New'
  colorMap?: Partial<TajweedColorMap>; // override specific rule colors
  showVerseNumber?: boolean; // default true
  style?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  onPress?: () => void;
};

export type QuranSurahProps = {
  surah: number;
  fontSize?: number;
  fontFamily?: string;
  colorMap?: Partial<TajweedColorMap>;
  showVerseNumbers?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  renderVerse?: (ayah: number, segments: TajweedSegment[]) => React.ReactNode;
};

export type QuranWordProps = {
  segments: TajweedSegment[];
  fontSize?: number;
  fontFamily?: string;
  colorMap?: Partial<TajweedColorMap>;
  style?: StyleProp<TextStyle>;
};
