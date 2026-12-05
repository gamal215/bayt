# Bayt (بيت)
[العربية](README.ar.md)

> Part of a set of small, dependency-free Arabic tools: **[أدوات عربية](https://gamal215.github.io/arabic-tools/)**.

Tiny, dependency-free layout for Arabic poetry. A bayt is two real columns (sadr and ajz) that meet on a straight central axis. A qasida is a numbered list of them. Heavy tashkeel is not clipped. On a narrow screen it stacks into sadr over an indented ajz instead of cramming two cramped columns. About 2.6 KB minified (about 1.4 KB gzipped).

There is no npm package; use the files in `dist/` straight from this repo. Download `dist/bayt.esm.js` and import it:

```js
import { qasida, inject } from './bayt.esm.js';

inject(); // adds the stylesheet once
document.querySelector('#poem').innerHTML = qasida(`
قِفَا نَبْكِ مِنْ ذِكْرَى حَبِيبٍ وَمَنْزِلِ *** بِسِقْطِ اللِّوَى بَيْنَ الدَّخُولِ فَحَوْمَلِ
فَتُوضِحَ فَالْمِقْرَاةِ لَمْ يَعْفُ رَسْمُهَا *** لِمَا نَسَجَتْهَا مِنْ جَنُوبٍ وَشَمْأَلِ
`, { title: 'معلقة امرئ القيس' });
```

Script tag (download `dist/bayt.min.js` first):

```html
<script src="bayt.min.js"></script>
<script>Bayt.inject(); el.innerHTML = Bayt.qasida(text);</script>
```

## Input

`qasida` takes text or an array of `[sadr, ajz]` pairs. In text, a bayt is either one line with a separator (`***`, `|`, `...`, `…` or a tab) between the halves, or two consecutive lines (sadr then ajz).

## API

| Function | What it does |
| --- | --- |
| `qasida(input, opts?)` | HTML for a whole poem. Options: `title`, `numbered` (default true), `start` (first number), `className` |
| `bayt(sadr, ajz, opts?)` | HTML for one bayt |
| `parse(text)` | Text to `[[sadr, ajz], ...]` |
| `css` | The stylesheet as a string |
| `inject()` | Adds `css` to the page once |

All text is HTML-escaped. Numbers use Arabic-Indic digits through a CSS counter, so they are not part of the verse text and copying a poem does not pick them up.

## Layout notes

- Columns are a CSS grid, so the two halves share the same width and the same axis on every line.
- The narrow-screen switch uses a container query (below 34rem of the poem's own width), not the screen width, so it also works in a narrow sidebar. Container queries need a browser from 2023 or later; older ones keep the two-column layout.
- Line height is 2.4 so stacked diacritics do not collide between lines. The font is Amiri if you have it, then Noto Naskh Arabic, then the system serif. Self-host Amiri for the best result.
- Style it with CSS: `.bayt-poem`, `.bayt`, `.bayt-s` (sadr), `.bayt-a` (ajz), `.bayt-title`.

## Demo

Open `demo/index.html` in a browser, then resize the window.

## Develop

```
npm install
npm test
```

## From a CDN, without npm

jsDelivr serves this repo directly, so you can use it without cloning:

```js
import { qasida } from 'https://cdn.jsdelivr.net/gh/gamal215/bayt@main/dist/bayt.esm.js';
```

## License

Apache-2.0, copyright جمال أيمن (Gamal Ayman). See `LICENSE` and `NOTICE`. If you redistribute the code or a modified version, keep the `NOTICE` file and the copyright header in the files.
