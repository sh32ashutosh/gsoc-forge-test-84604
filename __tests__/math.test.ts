import { describe, expect, it } from 'vitest';
import { add, greet } from '../src/math.js';

describe('add', () => {
  it('adds numbers', () => expect(add(1, 2)).toBe(3));
});

describe('greet', () => {
  it('greets by name', () => expect(greet('World')).toBe('Hello, World!'));
  it('throws on empty string', () => expect(() => greet('')).toThrow('Name cannot be empty'));
  it('throws on whitespace', () => expect(() => greet('   ')).toThrow());
});
