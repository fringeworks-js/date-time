import from from '../from/from';
import type { DateRange } from '../types';
import toIsoString from './toIsoString';

describe('toIsoString', () => {
  it('ISO 8601 の範囲の文字列（開いた端は ..）', () => {
    expect(
      toIsoString({ start: '2026-12-01', end: '2026-12-07' } as DateRange),
    ).toBe('2026-12-01/2026-12-07');
    expect(toIsoString({ start: '2026-12-01', end: null } as DateRange)).toBe(
      '2026-12-01/..',
    );
    expect(toIsoString({ start: null, end: null })).toBe('../..');
  });

  it('from で読み戻せる', () => {
    for (const value of ['2026-12-01/2026-12-07', '../2026-12-07', '../..']) {
      expect(toIsoString(from(value))).toBe(value);
    }
  });
});
