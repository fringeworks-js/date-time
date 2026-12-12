import { createRandom, SAMPLE_COUNT } from '../../../test/random';
import { randomPlainTime } from '../../../test/randomTime';
import type { Time } from '../types';
import getMinutesBetween from './getMinutesBetween';

describe('getMinutesBetween', () => {
  it('end の方が早ければ負の数、秒は小数', () => {
    expect(getMinutesBetween('23:00:00' as Time, '01:00:00' as Time)).toBe(
      -1320,
    );
    expect(getMinutesBetween('20:00:00' as Time, '20:00:30' as Time)).toBe(0.5);
  });

  it('Temporal の until と同じ（抜き取り）', () => {
    const random = createRandom(505);
    for (let index = 0; index < SAMPLE_COUNT; index += 1) {
      const start = randomPlainTime(random);
      const end = randomPlainTime(random);
      expect(
        getMinutesBetween(start.toString() as Time, end.toString() as Time),
      ).toBe(start.until(end).total('minutes'));
    }
  });
});
