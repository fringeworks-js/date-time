import type { FiscalQuarter } from '../types';
import iterate from './iterate';

const quarter = (value: string) => value as FiscalQuarter;

describe('iterate', () => {
  it('両端を含めて1つずつ返し、逆なら入れ替える', () => {
    expect([...iterate(quarter('2026-Q3'), quarter('2027-Q1'))]).toEqual([
      '2026-Q3',
      '2026-Q4',
      '2027-Q1',
    ]);
    expect([...iterate(quarter('2027-Q1'), quarter('2026-Q4'))]).toEqual([
      '2026-Q4',
      '2027-Q1',
    ]);
  });
});
