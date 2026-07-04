# Changelog

All notable changes to this project are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/), and this project adheres to
[Semantic Versioning](https://semver.org/).

## [0.1.3]

### Changed
- A heavy consonant carrying a tanwin that triggers a noon rule now shows BOTH
  rules, matching the QPC font: the consonant is tafkhim (blue) and the tanwin
  keeps its nasal color (e.g. ضٌ before an ikhfa letter → blue ض + green tanwin).
  Implemented by excluding tanwin marks from the tafkhim span and ranking
  tafkhim above the nasal rules (still below madd/qalqalah) in `RULE_PRIORITY`.

## [0.1.2]

### Changed
- Default `tafkhim` color is now blue (`#007EFF`) to match the QPC V4 tajweed
  font scheme used on Quran.com (was deep orange). `ghunnah` (green) and
  `qalaqah` (turquoise) already matched. Override any color via `colorMap`.

## [0.1.1]

### Fixed
- Color bleed: a tag's color (e.g. ham_wasl grey) was inheriting onto the
  following same-word letters because the orphan-diacritic regex spanned all
  Arabic letters, not just combining marks. Now only bare combining marks
  inherit. (e.g. in ٱلْكِتَ only ٱ is grey, not ل ك ت.)
- Nested tajweed tags (e.g. a silent letter inside a madd) no longer leak
  literal tags into the rendered text; the innermost rule wins for its span.

## [0.1.0]

### Added
- Initial package: `QuranVerse`, `QuranSurah`, `QuranWord` components.
- Utilities: `getAyahSegments`, `getAyahText`, `getSurahSegments`,
  `getSurahAyahCount`, `resolveColor`, `mergeColorMap`, `toArabicNumber`,
  `verseEndMarker`.
- Bundled offline data for all 6236 verses (Quran.com `text_uthmani_tajweed`),
  including computed tafkhim/tarqiq (wasl reading).
- Bundled Scheherazade New font (SIL OFL 1.1).
- Themeable colors via `colorMap` / `DEFAULT_TAJWEED_COLORS` with multi-rule
  resolution by `RULE_PRIORITY`.
- Jest test suite (colors, numerals, data decoding, components).
