import test from 'node:test';
import assert from 'node:assert/strict';
import { parse, bayt, qasida, css } from '../src/index.js';
import fs from 'fs';
test('parse with separators', () => {
  assert.deepEqual(parse('أ *** ب\nج | د'), [['أ', 'ب'], ['ج', 'د']]);
  assert.deepEqual(parse('أ … ب'), [['أ', 'ب']]);
  assert.deepEqual(parse('أ ... ب'), [['أ', 'ب']]);
});
test('parse pairs lines', () => {
  assert.deepEqual(parse('أ\nب\n\nج\nد\nهـ'), [['أ', 'ب'], ['ج', 'د'], ['هـ', '']]);
});
test('tashkeel survives untouched', () => {
  const s = 'قِفَا نَبْكِ مِنْ ذِكْرَى', a = 'بِسِقْطِ اللِّوَى';
  const h = bayt(s, a);
  assert.ok(h.includes(s) && h.includes(a));
});
test('html is escaped', () => {
  assert.ok(!bayt('<b>x</b>', '"y"').includes('<b>'));
  assert.ok(bayt('a&b', 'c').includes('a&amp;b'));
});
test('qasida', () => {
  const h = qasida('أ *** ب\nج *** د', { title: 'ت' });
  assert.equal((h.match(/class="bayt bayt-numbered"/g) || []).length, 2);
  assert.ok(h.includes('dir="rtl"') && h.includes('bayt-title'));
  assert.ok(!qasida([['أ', 'ب']], { numbered: false }).includes('bayt-numbered'));
  assert.ok(qasida([['أ', 'ب']], { start: 10 }).includes('--bayt-start:9'));
});
test('css has the narrow-screen stack', () => assert.ok(css.includes('@container')));
test('browser bundle exposes global', () => {
  const code = fs.readFileSync(new URL('../dist/bayt.min.js', import.meta.url), 'utf8');
  const g = new Function(code + ';return Bayt;')();
  assert.equal(g.parse('أ *** ب')[0][1], 'ب');
});
