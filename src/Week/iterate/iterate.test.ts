import type { Week } from '../types';
import iterate from './iterate';

describe('iterate', () => {
  it('両端を含めて1週ずつ返し、逆なら入れ替える', () => {
    expect([...iterate('2026-W52' as Week, '2027-W01' as Week)]).toEqual([
      '2026-W52',
      '2026-W53',
      '2027-W01',
    ]);
    expect([...iterate('2027-W01' as Week, '2026-W53' as Week)]).toEqual([
      '2026-W53',
      '2027-W01',
    ]);
  });
});
