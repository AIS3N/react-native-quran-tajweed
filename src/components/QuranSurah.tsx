import React from 'react';
import { Text, View } from 'react-native';
import type { QuranSurahProps, TajweedSegment } from '../types';
import { getSurahSegments } from '../utils/data';
import { mergeColorMap, resolveColor } from '../utils/colors';
import { toArabicNumber } from '../utils/numerals';

const DEFAULT_FONT_SIZE = 28;
const DEFAULT_FONT_FAMILY = 'Scheherazade New';

/**
 * Renders all ayahs of a surah. Convenient for short surahs; for long surahs
 * (e.g. Al-Baqarah) prefer a FlatList/FlashList of <QuranVerse/> rows, since
 * this renders every verse eagerly. Pass `renderVerse` to control each row.
 */
export function QuranSurah({
  surah,
  fontSize = DEFAULT_FONT_SIZE,
  fontFamily = DEFAULT_FONT_FAMILY,
  colorMap,
  showVerseNumbers = true,
  containerStyle,
  renderVerse,
}: QuranSurahProps) {
  const verses = getSurahSegments(surah);
  if (!verses) return null;

  const colors = mergeColorMap(colorMap);

  const renderDefault = (ayah: number, segments: TajweedSegment[]) => (
    <Text
      key={ayah}
      style={{ fontFamily, fontSize, writingDirection: 'rtl' }}
    >
      {segments.map((seg, i) => {
        const color = resolveColor(seg.rules, colors);
        return (
          <Text key={i} style={color ? { color } : undefined}>
            {seg.text}
          </Text>
        );
      })}
      {showVerseNumbers ? <Text>{` ${toArabicNumber(ayah)} `}</Text> : null}
    </Text>
  );

  return (
    <View style={containerStyle}>
      {verses.map(({ ayah, segments }) =>
        renderVerse ? (
          <React.Fragment key={ayah}>
            {renderVerse(ayah, segments)}
          </React.Fragment>
        ) : (
          renderDefault(ayah, segments)
        ),
      )}
    </View>
  );
}
