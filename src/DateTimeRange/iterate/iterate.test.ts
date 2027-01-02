import durationFrom from '../../Duration/from';
import type { DateTimeRange } from '../types';
import iterate from './iterate';

const r = (start: string | null, end: string | null) =>
  ({ start, end }) as DateTimeRange;

describe('iterate', () => {
  it('includeEnd なら、刻みが届くときだけ終わりも返す', () => {
    const range = r('2026-12-03T23:00:00', '2026-12-04T00:00:00');
    expect([...iterate(range, { minutes: 30 }, { includeEnd: true })]).toEqual([
      '2026-12-03T23:00:00',
      '2026-12-03T23:30:00',
      '2026-12-04T00:00:00',
    ]);
    expect([...iterate(range, { minutes: 40 }, { includeEnd: true })]).toEqual([
      '2026-12-03T23:00:00',
      '2026-12-03T23:40:00',
    ]);
  });

  it('includeEnd で、最後の日時（9999年の終わり）まで返せる', () => {
    const range = r('9999-12-31T23:59:58', '9999-12-31T23:59:59');
    expect([...iterate(range, { seconds: 1 }, { includeEnd: true })]).toEqual([
      '9999-12-31T23:59:58',
      '9999-12-31T23:59:59',
    ]);
  });

  it('一定の間隔で、終わりを含めずに返す', () => {
    expect([
      ...iterate(r('2026-12-03T23:00:00', '2026-12-04T01:00:00'), {
        minutes: 30,
      }),
    ]).toEqual([
      '2026-12-03T23:00:00',
      '2026-12-03T23:30:00',
      '2026-12-04T00:00:00',
      '2026-12-04T00:30:00',
    ]);
    expect([
      ...iterate(r('2026-12-01T09:00:00', '2026-12-15T09:00:00'), { weeks: 1 }),
    ]).toEqual(['2026-12-01T09:00:00', '2026-12-08T09:00:00']);
    expect([
      ...iterate(r('2026-12-01T09:00:00', '2026-12-01T09:00:00'), { days: 1 }),
    ]).toEqual([]);
  });

  it('Duration を milliseconds で渡せる', () => {
    const milliseconds = durationFrom({ hours: 12 });
    expect([
      ...iterate(r('2026-12-03T18:00:00', '2026-12-04T18:00:00'), {
        milliseconds,
      }),
    ]).toEqual(['2026-12-03T18:00:00', '2026-12-04T06:00:00']);
  });

  it('秒の整数でない刻みは RangeError', () => {
    expect(() =>
      iterate(r('2026-12-01T09:00:00', '2026-12-02T09:00:00'), {
        milliseconds: 1500,
      }).next(),
    ).toThrow(RangeError);
  });

  it('開いた範囲・正の長さでない刻みは RangeError', () => {
    expect(() =>
      iterate(r('2026-12-01T09:00:00', null), { days: 1 }).next(),
    ).toThrow(RangeError);
    expect(() =>
      iterate(r('2026-12-01T09:00:00', '2026-12-02T09:00:00'), {
        days: -1,
      }).next(),
    ).toThrow(RangeError);
  });
});
