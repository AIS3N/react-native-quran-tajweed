import { Text } from 'react-native';
import type { QuranWordProps } from '../types';
import { mergeColorMap, resolveColor } from '../utils/colors';

const DEFAULT_FONT_SIZE = 28;
const DEFAULT_FONT_FAMILY = 'Scheherazade New';

/**
 * Renders an array of tajweed segments as a single run of colored Arabic text.
 * The lowest-level primitive — compose it yourself (e.g. wrap in a Pressable
 * with a BlurView overlay) for custom layouts like blur-on-touch.
 */
export function QuranWord({
  segments,
  fontSize = DEFAULT_FONT_SIZE,
  fontFamily = DEFAULT_FONT_FAMILY,
  colorMap,
  style,
}: QuranWordProps) {
  const colors = mergeColorMap(colorMap);
  return (
    <Text style={[{ fontFamily, fontSize, writingDirection: 'rtl' }, style]}>
      {segments.map((seg, i) => {
        const color = resolveColor(seg.rules, colors);
        return (
          <Text key={i} style={color ? { color } : undefined}>
            {seg.text}
          </Text>
        );
      })}
    </Text>
  );
}
