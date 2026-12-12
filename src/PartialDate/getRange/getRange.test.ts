import type { PartialDate } from '../types';
import getRange from './getRange';

describe('getRange', () => {
  it('指しうる日付の範囲', () => {
    expect(getRange('2026' as PartialDate)).toEqual({
      start: '2026-01-01',
      end: '2026-12-31',
    });
    expect(getRange('2024-02' as PartialDate)).toEqual({
      start: '2024-02-01',
      end: '2024-02-29',
    });
    expect(getRange('2026-12-03' as PartialDate)).toEqual({
      start: '2026-12-03',
      end: '2026-12-03',
    });
  });
});
