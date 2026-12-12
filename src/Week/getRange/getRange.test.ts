import type { Week } from '../types';
import getRange from './getRange';

describe('getRange', () => {
  it('月曜〜日曜', () => {
    expect(getRange('2026-W49' as Week)).toEqual({
      start: '2026-11-30',
      end: '2026-12-06',
    });
  });
});
