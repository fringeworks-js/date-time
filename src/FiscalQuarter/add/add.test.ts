import type { FiscalQuarter } from '../types';
import add from './add';

const quarter = (value: string) => value as FiscalQuarter;

describe('add', () => {
  it('四半期を足し引きする', () => {
    expect(add(quarter('2026-Q4'), { quarters: 1 })).toBe('2027-Q1');
    expect(add(quarter('2026-Q1'), { quarters: -1 })).toBe('2025-Q4');
    expect(add(quarter('2026-Q2'), { years: 1, quarters: 2 })).toBe('2027-Q4');
  });

  it('年度が 1〜9999 を外れたら RangeError', () => {
    expect(() => add(quarter('9999-Q4'), { quarters: 1 })).toThrow(
      'The resulting FiscalQuarter is out of range.',
    );
  });
});
