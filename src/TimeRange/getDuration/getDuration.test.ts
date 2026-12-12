import { createRandom, randomInt } from '../../../test/random';
import { minuteRange, naiveMinutes } from '../../../test/timeRange';
import getDuration from './getDuration';

describe('getDuration', () => {
  it('長さ（秒）', () => {
    expect(getDuration(minuteRange(22 * 60, 2 * 60))).toBe(4 * 3600);
    expect(getDuration(minuteRange(9 * 60, 9 * 60))).toBe(86_400);
    expect(getDuration(minuteRange(null, 9 * 60))).toBe(9 * 3600);
    expect(getDuration(minuteRange(22 * 60, null))).toBe(2 * 3600);
    expect(getDuration({ start: '09:00:00', end: '09:00:30' } as never)).toBe(
      30,
    );
  });

  it('1分ずつ数えた結果と同じ（抜き取り）', () => {
    const random = createRandom(7103);
    for (let i = 0; i < 500; i += 1) {
      const range = minuteRange(
        randomInt(random, 0, 1439),
        randomInt(random, 0, 1439),
      );
      const minutes = naiveMinutes(range).filter(Boolean).length;
      expect(getDuration(range)).toBe(minutes * 60);
    }
  });
});
