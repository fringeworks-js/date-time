import type { ExtendedTime } from '../types';
import toTime from './toTime';

describe('toTime', () => {
  it('24時間で折り返す', () => {
    expect(toTime('25:30:00' as ExtendedTime)).toBe('01:30:00');
    expect(toTime('24:00:00' as ExtendedTime)).toBe('00:00:00');
    expect(toTime('23:00:00' as ExtendedTime)).toBe('23:00:00');
  });
});
