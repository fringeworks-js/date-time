import type { Time } from '../types';
import compare from './compare';

describe('compare', () => {
  it('前後を比べる', () => {
    expect(compare('09:00:00' as Time, '10:00:00' as Time)).toBe(-1);
    expect(compare('10:00:00' as Time, '10:00:00' as Time)).toBe(0);
    expect(compare('23:00:00' as Time, '01:00:00' as Time)).toBe(1);
  });
});
