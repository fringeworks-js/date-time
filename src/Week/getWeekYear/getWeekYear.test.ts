import type { Week } from '../types';
import getWeekYear from './getWeekYear';

describe('getWeekYear', () => {
  it('週の年を返す', () => {
    expect(getWeekYear('2026-W53' as Week)).toBe(2026);
  });
});
