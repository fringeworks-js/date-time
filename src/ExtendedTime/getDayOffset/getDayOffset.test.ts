import type { ExtendedTime } from '../types';
import getDayOffset from './getDayOffset';

describe('getDayOffset', () => {
  it('基準の日から何日後か', () => {
    expect(getDayOffset('23:59:59' as ExtendedTime)).toBe(0);
    expect(getDayOffset('24:00:00' as ExtendedTime)).toBe(1);
  });
});
