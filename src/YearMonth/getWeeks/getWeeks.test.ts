import type { YearMonth } from '../types';
import getWeeks from './getWeeks';

const yearMonth = (value: string) => value as YearMonth;

describe('getWeeks', () => {
  it('デフォルトは日曜始まりで、月の外の日は前後の月の日付', () => {
    // 2026-12-01 は火曜、2026-12-31 は木曜
    const weeks = getWeeks(yearMonth('2026-12'));
    expect(weeks).toHaveLength(5);
    expect(weeks[0]).toEqual([
      '2026-11-29',
      '2026-11-30',
      '2026-12-01',
      '2026-12-02',
      '2026-12-03',
      '2026-12-04',
      '2026-12-05',
    ]);
    expect(weeks[4]).toEqual([
      '2026-12-27',
      '2026-12-28',
      '2026-12-29',
      '2026-12-30',
      '2026-12-31',
      '2027-01-01',
      '2027-01-02',
    ]);
  });

  it("outsideDays: 'null' で、月の外の日を null にする", () => {
    const weeks = getWeeks(yearMonth('2026-12'), { outsideDays: 'null' });
    expect(weeks[0]).toEqual([
      null,
      null,
      '2026-12-01',
      '2026-12-02',
      '2026-12-03',
      '2026-12-04',
      '2026-12-05',
    ]);
    expect(weeks[4]?.slice(4)).toEqual(['2026-12-31', null, null]);
  });

  it('weekStartsOn で週の始まりを変えられる', () => {
    const weeks = getWeeks(yearMonth('2026-12'), { weekStartsOn: 1 });
    expect(weeks[0]?.[0]).toBe('2026-11-30');
    expect(weeks[weeks.length - 1]?.[6]).toBe('2027-01-03');
  });

  it('月の日数と曜日の並びで、4〜6週になる', () => {
    // 2026-02 は日曜始まりで、28日がちょうど4週に収まる
    expect(getWeeks(yearMonth('2026-02'))).toHaveLength(4);
    // 2026-08-01 は土曜で、31日あるので6週になる
    expect(getWeeks(yearMonth('2026-08'))).toHaveLength(6);
  });

  it('扱う範囲の端で、月の外の日が範囲を外れるときは null にすれば使える', () => {
    // 0001-01-01 は月曜
    expect(() => getWeeks(yearMonth('0001-01'))).toThrow(RangeError);
    expect(
      getWeeks(yearMonth('0001-01'), { outsideDays: 'null' })[0]?.slice(0, 2),
    ).toEqual([null, '0001-01-01']);
    expect(getWeeks(yearMonth('0001-01'), { weekStartsOn: 1 })[0]?.[0]).toBe(
      '0001-01-01',
    );
  });

  it('正しくないオプションは RangeError', () => {
    expect(() =>
      getWeeks(yearMonth('2026-12'), {
        outsideDays: 'hide' as unknown as 'null',
      }),
    ).toThrow(RangeError);
    expect(() =>
      getWeeks(yearMonth('2026-12'), { weekStartsOn: -1 as 0 }),
    ).toThrow(RangeError);
  });
});
