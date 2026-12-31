import { strictEqual } from 'node:assert';
import { test } from 'node:test';
import { grok, unescapeCString } from '../dist/index.mjs';

test('a cstring newline removes adjacent spacing on both sides', () => {
  for (const newline of ['\n', '\r\n', '\r', '\v', '\f']) {
    strictEqual(unescapeCString(`"ab \t${newline}\u00a0 cd"`), 'abcd');
  }
  strictEqual(unescapeCString('"a \n \r\n b"'), 'ab');
});

test('a cstring preserves other spacing and unescapes doubled quotes', () => {
  strictEqual(unescapeCString('" a\t ""b""\u00a0 "'), ' a\t "b"\u00a0 ');
  strictEqual(unescapeCString('"a\n \u2003b"'), 'a\u2003b');
});

test('grok joins a multiline character string without the indentation', () => {
  const [module] = grok(`M {iso} DEFINITIONS ::= BEGIN
    s IA5String ::= "hello   \n    world"
  END`);
  strictEqual(module.assignments.s.value.value, 'helloworld');
});
