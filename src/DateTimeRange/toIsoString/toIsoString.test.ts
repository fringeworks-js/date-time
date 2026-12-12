import type { DateTimeRange } from '../types';
import toIsoString from './toIsoString';

describe('toIsoString', () => {
  it('ISO 8601 の範囲の文字列（開いた端は ..）', () => {
    expect(
      toIsoString({
        start: '2026-12-03T20:00:00',
        end: '2026-12-04T06:00:00',
      } as DateTimeRange),
    ).toBe('2026-12-03T20:00:00/2026-12-04T06:00:00');
    expect(toIsoString({ start: null, end: null })).toBe('../..');
  });
});
