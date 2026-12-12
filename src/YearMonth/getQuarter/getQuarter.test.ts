import type { YearMonth } from '../types';
import getQuarter from './getQuarter';

describe('getQuarter', () => {
  it('年度の第何四半期か（デフォルトは4月始まり）', () => {
    expect(getQuarter('2026-01' as YearMonth)).toBe(4);
    expect(getQuarter('2026-04' as YearMonth)).toBe(1);
    expect(getQuarter('2026-01' as YearMonth, { startMonth: 1 })).toBe(1);
  });
});
