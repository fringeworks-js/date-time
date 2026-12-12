import { minuteRange } from '../../../test/timeRange';
import type { CalendarDate } from '../../CalendarDate/types';
import toDateTimeRange from './toDateTimeRange';

const date = (value: string) => value as CalendarDate;

describe('toDateTimeRange', () => {
  it('その日の日時の範囲（日をまたげば終わりは翌日）', () => {
    expect(toDateTimeRange(minuteRange(540, 1020), date('2026-12-03'))).toEqual(
      {
        start: '2026-12-03T09:00:00',
        end: '2026-12-03T17:00:00',
      },
    );
    expect(
      toDateTimeRange(minuteRange(22 * 60, 2 * 60), date('2026-12-31')),
    ).toEqual({
      start: '2026-12-31T22:00:00',
      end: '2027-01-01T02:00:00',
    });
    expect(
      toDateTimeRange(minuteRange(null, null), date('2026-12-03')),
    ).toEqual({
      start: '2026-12-03T00:00:00',
      end: '2026-12-04T00:00:00',
    });
  });

  it('9999年12月31日より後になれば RangeError', () => {
    expect(() =>
      toDateTimeRange(minuteRange(22 * 60, 2 * 60), date('9999-12-31')),
    ).toThrow(RangeError);
  });
});
