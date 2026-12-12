import type { CalendarDate } from '../../CalendarDate/types';
import type { Time } from '../types';
import toDateTime from './toDateTime';

describe('toDateTime', () => {
  it('日付と組み合わせて日時にする', () => {
    expect(toDateTime('20:30:00' as Time, '2026-12-03' as CalendarDate)).toBe(
      '2026-12-03T20:30:00',
    );
  });
});
