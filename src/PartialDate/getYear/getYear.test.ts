import type { PartialDate } from '../types';
import getYear from './getYear';

describe('getYear', () => {
  it('年の数', () => {
    expect(getYear('2026' as PartialDate)).toBe(2026);
    expect(getYear('2026-12-03' as PartialDate)).toBe(2026);
  });
});
