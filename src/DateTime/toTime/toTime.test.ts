import type { DateTime } from '../types';
import toTime from './toTime';

describe('toTime', () => {
  it('時刻の部分', () => {
    expect(toTime('2026-12-03T20:30:15' as DateTime)).toBe('20:30:15');
  });
});
