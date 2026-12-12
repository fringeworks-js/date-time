import type { DateTimeRange } from '../types';
import splitByDate from './splitByDate';

const r = (start: string, end: string) => ({ start, end }) as DateTimeRange;

describe('splitByDate', () => {
  it('日ごとに分ける', () => {
    expect(
      splitByDate(r('2026-12-03T20:00:00', '2026-12-04T06:00:00')),
    ).toEqual([
      {
        date: '2026-12-03',
        range: r('2026-12-03T20:00:00', '2026-12-04T00:00:00'),
      },
      {
        date: '2026-12-04',
        range: r('2026-12-04T00:00:00', '2026-12-04T06:00:00'),
      },
    ]);
    expect(
      splitByDate(r('2026-12-03T20:00:00', '2026-12-04T00:00:00')),
    ).toEqual([
      {
        date: '2026-12-03',
        range: r('2026-12-03T20:00:00', '2026-12-04T00:00:00'),
      },
    ]);
  });

  it('dayStartHour を渡すと区切りを考えて分ける', () => {
    expect(
      splitByDate(r('2026-12-03T20:00:00', '2026-12-04T06:00:00'), {
        dayStartHour: 5,
      }),
    ).toEqual([
      {
        date: '2026-12-03',
        range: r('2026-12-03T20:00:00', '2026-12-04T05:00:00'),
      },
      {
        date: '2026-12-04',
        range: r('2026-12-04T05:00:00', '2026-12-04T06:00:00'),
      },
    ]);
    expect(
      splitByDate(r('2026-12-04T02:00:00', '2026-12-04T04:00:00'), {
        dayStartHour: 5,
      }),
    ).toEqual([
      {
        date: '2026-12-03',
        range: r('2026-12-04T02:00:00', '2026-12-04T04:00:00'),
      },
    ]);
  });

  it('長さ0の範囲は空の配列。開いた範囲・正しくない dayStartHour は RangeError', () => {
    expect(
      splitByDate(r('2026-12-03T20:00:00', '2026-12-03T20:00:00')),
    ).toEqual([]);
    expect(() =>
      splitByDate({ start: null, end: '2026-12-03T20:00:00' } as DateTimeRange),
    ).toThrow(RangeError);
    expect(() =>
      splitByDate(r('2026-12-03T20:00:00', '2026-12-04T06:00:00'), {
        dayStartHour: 24,
      }),
    ).toThrow(RangeError);
  });
});
