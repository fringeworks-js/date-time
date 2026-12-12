import type { Week } from '../types';
import add from './add';

describe('add', () => {
  it('週を足し引きする（年をまたぐ）', () => {
    expect(add('2026-W53' as Week, { weeks: 1 })).toBe('2027-W01');
    expect(add('2027-W01' as Week, { weeks: -1 })).toBe('2026-W53');
    expect(add('2027-W52' as Week, { weeks: 1 })).toBe('2028-W01');
  });

  it('週の年が範囲を外れたら RangeError', () => {
    expect(() => add('0001-W01' as Week, { weeks: -1 })).toThrow(
      'The resulting Week is out of range.',
    );
  });
});
