import type { YearMonth } from '../types';
import iterate from './iterate';

const yearMonth = (value: string) => value as YearMonth;

describe('iterate', () => {
  it('両端を含めて1か月ずつ返す', () => {
    expect([...iterate(yearMonth('2026-11'), yearMonth('2027-02'))]).toEqual([
      '2026-11',
      '2026-12',
      '2027-01',
      '2027-02',
    ]);
  });

  it('同じ年月なら1つだけ返す', () => {
    expect([...iterate(yearMonth('2026-12'), yearMonth('2026-12'))]).toEqual([
      '2026-12',
    ]);
  });

  it('start が end より後なら入れ替え、前の年月から順に返す', () => {
    expect([...iterate(yearMonth('2027-01'), yearMonth('2026-12'))]).toEqual([
      '2026-12',
      '2027-01',
    ]);
  });
});
