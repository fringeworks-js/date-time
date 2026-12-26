import type { ExtendedTime } from '../types';
import add from './add';

describe('add', () => {
  it('一周せずに足す', () => {
    expect(add('23:00:00' as ExtendedTime, { hours: 2 })).toBe('25:00:00');
    expect(add('25:00:00' as ExtendedTime, { minutes: -90 })).toBe('23:30:00');
    expect(add('25:00:00' as ExtendedTime, {})).toBe('25:00:00');
  });

  it('ミリ秒を足し、結果の1秒に満たない分は切り捨てる', () => {
    expect(add('20:30:00' as ExtendedTime, { milliseconds: 5_400_000 })).toBe('22:00:00');
    expect(add('20:30:00' as ExtendedTime, { milliseconds: 1999 })).toBe('20:30:01');
    // 20:29:59.999 の秒までは 20:29:59
    expect(add('20:30:00' as ExtendedTime, { milliseconds: -1 })).toBe('20:29:59');
    expect(() => add('20:30:00' as ExtendedTime, { milliseconds: 0.5 })).toThrow(
      RangeError,
    );
  });

  it('範囲を外れたら RangeError', () => {
    expect(() => add('47:00:00' as ExtendedTime, { hours: 1 })).toThrow(
      'The resulting ExtendedTime is out of range. Hours must be between 00 and 47.',
    );
    expect(() => add('00:00:00' as ExtendedTime, { seconds: -1 })).toThrow(
      RangeError,
    );
    expect(() => add('00:00:00' as ExtendedTime, { minutes: 0.5 })).toThrow(
      RangeError,
    );
  });
});
