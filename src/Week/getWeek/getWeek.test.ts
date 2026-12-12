import type { Week } from '../types';
import getWeek from './getWeek';

describe('getWeek', () => {
  it('週番号を返す', () => {
    expect(getWeek('2026-W05' as Week)).toBe(5);
  });
});
