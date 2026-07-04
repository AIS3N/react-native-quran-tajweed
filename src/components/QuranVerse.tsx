import { Pressable, Text, View } from 'react-native';
import type { QuranVerseProps } from '../types';
import { getAyahSegments } from '../utils/data';
import { mergeColorMap, resolveColor } from '../utils/colors';
import { toArabicNumber } from '../utils/numerals';

const DEFAULT_FONT_SIZE = 28;
const DEFAULT_FONT_FAMILY = 'Scheherazade New';

/**
 * Renders a single ayah with tajweed coloring and an optional verse number.
 * Data is loaded synchronously via getAyahSegments — no async/effect needed.
 * Returns null if the surah/ayah is out of range.
 */
export function QuranVerse({
  surah,
  ayah,
  fontSize = DEFAULT_FONT_SIZE,
  fontFamily = DEFAULT_FONT_FAMILY,
  colorMap,
  showVerseNumber = true,
  style,
  containerStyle,
  onPress,
}: QuranVerseProps) {
  const segments = getAyahSegments(surah, ayah);
  if (!segments) return null;

  const colors = mergeColorMap(colorMap);

  const content = (
    <Text style={[{ fontFamily, fontSize, writingDirection: 'rtl' }, style]}>
      {segments.map((seg, i) => {
        const color = resolveColor(seg.rules, colors);
        return (
          <Text key={i} style={color ? { color } : undefined}>
            {seg.text}
          </Text>
        );
      })}
      {showVerseNumber ? <Text>{` ${toArabicNumber(ayah)} `}</Text> : null}
    </Text>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} style={containerStyle}>
        {content}
      </Pressable>
    );
  }
  return <View style={containerStyle}>{content}</View>;
}
