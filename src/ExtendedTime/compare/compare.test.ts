import type { ExtendedTime } from '../types';
import compare from './compare';

describe('compare', () => {
  it('前後を比べる（24時を超えても文字列の順）', () => {
    expect(
      compare('23:00:00' as ExtendedTime, '25:00:00' as ExtendedTime),
    ).toBe(-1);
    expect(
      compare('25:00:00' as ExtendedTime, '25:00:00' as ExtendedTime),
    ).toBe(0);
    expect(
      compare('26:00:00' as ExtendedTime, '09:00:00' as ExtendedTime),
    ).toBe(1);
  });
});
