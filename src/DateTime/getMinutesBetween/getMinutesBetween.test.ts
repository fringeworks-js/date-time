import { SAMPLE_COUNT, createRandom } from '../../../test/random';
import { randomPlainDateTime } from '../../../test/randomDateTime';
import type { DateTime } from '../types';
import getMinutesBetween from './getMinutesBetween';

const dateTime = (value: string) => value as DateTime;

describe('getMinutesBetween', () => {
  it('分の差。秒は小数、逆なら負の数', () => {
    expect(
      getMinutesBetween(
        dateTime('2026-12-03T23:30:00'),
        dateTime('2026-12-04T01:00:30'),
      ),
    ).toBe(90.5);
    expect(
      getMinutesBetween(
        dateTime('2026-12-04T01:00:00'),
        dateTime('2026-12-03T23:30:00'),
      ),
    ).toBe(-90);
  });

  it(`抜き取りの ${SAMPLE_COUNT} 組で Temporal の until と同じ`, () => {
    const random = createRandom(13);
    let mismatches = 0;
    for (let index = 0; index < SAMPLE_COUNT; index += 1) {
      const start = randomPlainDateTime(random);
      const end = randomPlainDateTime(random);
      const expected = start.until(end).total({ unit: 'minutes' });
      const actual = getMinutesBetween(
        dateTime(start.toString()),
        dateTime(end.toString()),
      );
      if (Math.abs(actual - expected) > 1e-9) {
        mismatches += 1;
      }
    }
    expect(mismatches).toBe(0);
  });
});
