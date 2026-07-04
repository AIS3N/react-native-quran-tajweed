import TestRenderer, { act } from 'react-test-renderer';
import { QuranWord } from '../components/QuranWord';
import { QuranVerse } from '../components/QuranVerse';
import { resolveColor } from '../utils/colors';

function render(element: React.ReactElement) {
  let renderer!: TestRenderer.ReactTestRenderer;
  act(() => {
    renderer = TestRenderer.create(element);
  });
  return renderer;
}

// Recursively collect node colors from the rendered tree's style props.
function collectColors(node: any, out: string[] = []): string[] {
  if (!node || typeof node !== 'object') return out;
  const style = node.props?.style;
  const flat = Array.isArray(style) ? style : [style];
  for (const s of flat) if (s && s.color) out.push(s.color);
  for (const child of node.children ?? []) collectColors(child, out);
  return out;
}

describe('QuranWord', () => {
  it('renders segments and colors the tafkhim run', () => {
    const tree = render(
      <QuranWord
        segments={[
          { text: 'بِسْمِ ', rules: [] },
          { text: 'رَّ', rules: ['tafkhim'] },
        ]}
      />,
    );
    const json = tree.toJSON();
    expect(json).not.toBeNull();
    expect(collectColors(json)).toContain(resolveColor(['tafkhim']));
  });
});

describe('QuranVerse', () => {
  it('renders a valid ayah', () => {
    const tree = render(<QuranVerse surah={1} ayah={1} />);
    expect(tree.toJSON()).not.toBeNull();
  });

  it('returns null for an out-of-range ayah', () => {
    const tree = render(<QuranVerse surah={200} ayah={1} />);
    expect(tree.toJSON()).toBeNull();
  });

  it('wraps content in a pressable when onPress is provided', () => {
    const onPress = jest.fn();
    const tree = render(<QuranVerse surah={1} ayah={1} onPress={onPress} />);
    const json = tree.toJSON() as any;
    // Pressable renders to a host View with an onClick/onResponder handler.
    expect(json).not.toBeNull();
    expect(json.type).toBe('View');
  });
});
