import type { Time } from '../../Time/types';
import type { CalendarDate } from '../types';
import toDateTime from './toDateTime';

describe('toDateTime', () => {
  it('時刻と組み合わせて日時にする', () => {
    expect(toDateTime('2026-12-03' as CalendarDate, '00:00:00' as Time)).toBe(
      '2026-12-03T00:00:00',
    );
  });
});
