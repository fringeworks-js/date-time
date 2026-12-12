import type { Month } from '../types';
import add from './add';

describe('add', () => {
  it('一周する', () => {
    expect(add(12, { months: 1 })).toBe(1);
    expect(add(1, { months: -1 })).toBe(12);
    expect(add(3, { months: 25 })).toBe(4);
    expect(add(3, { months: -27 })).toBe(12);
    expect(add(5, {})).toBe(5);
  });

  it('正しくない月・整数でない長さは RangeError', () => {
    expect(() => add(13 as Month, { months: 1 })).toThrow(RangeError);
    expect(() => add(1, { months: 0.5 })).toThrow(
      'Invalid months: 0.5. Expected an integer.',
    );
  });
});
