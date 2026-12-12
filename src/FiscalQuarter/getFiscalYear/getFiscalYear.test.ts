import type { FiscalQuarter } from '../types';
import getFiscalYear from './getFiscalYear';

describe('getFiscalYear', () => {
  it('年度を返す', () => {
    expect(getFiscalYear('2026-Q3' as FiscalQuarter)).toBe(2026);
  });
});
