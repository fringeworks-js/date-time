import type { CalendarDate } from '../types';
import iterate from './iterate';

const date = (value: string) => value as CalendarDate;

describe('iterate', () => {
  it('両端を含めて1日ずつ返す', () => {
    expect([...iterate(date('2024-02-27'), date('2024-03-01'))]).toEqual([
      '2024-02-27',
      '2024-02-28',
      '2024-02-29',
      '2024-03-01',
    ]);
  });

  it('同じ日なら1つだけ返す', () => {
    expect([...iterate(date('2026-12-03'), date('2026-12-03'))]).toEqual([
      '2026-12-03',
    ]);
  });

  it('start が end より後なら入れ替え、前の日付から順に返す', () => {
    expect([...iterate(date('2027-01-01'), date('2026-12-30'))]).toEqual([
      '2026-12-30',
      '2026-12-31',
      '2027-01-01',
    ]);
  });
});
