import { minuteRange } from '../../../test/timeRange';
import durationFrom from '../../Duration/from';
import iterate from './iterate';

describe('iterate', () => {
  it('includeEnd なら、刻みが届くときだけ終わりも返す', () => {
    const options = { includeEnd: true };
    expect([
      ...iterate(minuteRange(9 * 60, 10 * 60), { minutes: 30 }, options),
    ]).toEqual(['09:00:00', '09:30:00', '10:00:00']);
    expect([
      ...iterate(minuteRange(9 * 60, 10 * 60), { minutes: 25 }, options),
    ]).toEqual(['09:00:00', '09:25:00', '09:50:00']);
    expect([
      ...iterate(minuteRange(23 * 60, 60), { hours: 1 }, options),
    ]).toEqual(['23:00:00', '00:00:00', '01:00:00']);
    // 開いた終わりは時刻が無いので、含めない
    expect([
      ...iterate(minuteRange(22 * 60, null), { hours: 1 }, options),
    ]).toEqual(['22:00:00', '23:00:00']);
  });

  it('一定の間隔で、終わりを含めずに返す', () => {
    expect([...iterate(minuteRange(9 * 60, 12 * 60), { minutes: 30 })]).toEqual(
      ['09:00:00', '09:30:00', '10:00:00', '10:30:00', '11:00:00', '11:30:00'],
    );
    expect([...iterate(minuteRange(9 * 60, 10 * 60), { minutes: 25 })]).toEqual(
      ['09:00:00', '09:25:00', '09:50:00'],
    );
  });

  it('日をまたぐ範囲は0時を過ぎても続ける', () => {
    expect([...iterate(minuteRange(22 * 60, 2 * 60), { hours: 1 })]).toEqual([
      '22:00:00',
      '23:00:00',
      '00:00:00',
      '01:00:00',
    ]);
    expect([...iterate(minuteRange(null, null), { hours: 6 })]).toHaveLength(4);
    expect([...iterate(minuteRange(0, 0), { seconds: 3600 })]).toHaveLength(24);
  });

  it('Duration を milliseconds で渡せる', () => {
    const milliseconds = durationFrom({ minutes: 30 });
    expect([...iterate(minuteRange(540, 600), { milliseconds })]).toEqual([
      '09:00:00',
      '09:30:00',
    ]);
  });

  it('刻みが秒の整数でなければ RangeError', () => {
    expect(() =>
      iterate(minuteRange(0, 60), { milliseconds: 1500 }).next(),
    ).toThrow(RangeError);
  });

  it('刻みが正の長さでなければ RangeError', () => {
    expect(() => iterate(minuteRange(0, 60), { minutes: 0 }).next()).toThrow(
      RangeError,
    );
  });
});
