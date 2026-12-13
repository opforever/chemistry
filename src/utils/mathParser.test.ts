import test from 'node:test';
import assert from 'node:assert/strict';
import { parseRichMathText } from './mathParser';

test('parses inline math, display math, bold, italic, and code cleanly', () => {
  const input = 'The electron configuration of **Sodium** is $1s^2\\,2s^2\\,2p^6\\,3s^1$ and *energy* is $$E = h\\nu$$ with `Z = 11`.';
  const segs = parseRichMathText(input);

  assert.equal(segs.some((s) => s.kind === 'bold' && s.value === 'Sodium'), true);
  assert.equal(segs.some((s) => s.kind === 'inline-math' && s.value === '1s^2\\,2s^2\\,2p^6\\,3s^1'), true);
  assert.equal(segs.some((s) => s.kind === 'italic' && s.value === 'energy'), true);
  assert.equal(segs.some((s) => s.kind === 'block-math' && s.value === 'E = h\\nu'), true);
  assert.equal(segs.some((s) => s.kind === 'code' && s.value === 'Z = 11'), true);
});

test('handles escaped dollar signs without opening math mode', () => {
  const segs = parseRichMathText('Cost is \\$50 and charge is $+1$.');
  assert.deepEqual(segs, [
    { kind: 'text', value: 'Cost is $50 and charge is ' },
    { kind: 'inline-math', value: '+1' },
    { kind: 'text', value: '.' },
  ]);
});

test('handles unclosed dollar sign gracefully as plain text', () => {
  const segs = parseRichMathText('Unclosed $symbol stays safe');
  assert.deepEqual(segs, [{ kind: 'text', value: 'Unclosed $symbol stays safe' }]);
});
