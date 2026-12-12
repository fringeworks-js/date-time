import { createRandom, randomInt, SAMPLE_COUNT } from '../../../test/random';
import { randomPlainTime } from '../../../test/randomTime';
import type { RoundingMode, RoundOptions } from '../../types';
import type { Time } from '../types';
import round from './round';

const MODES: RoundingMode[] = [
  'trunc',
  'expand',
  'floor',
  'ceil',
  'halfExpand',
  'halfEven',
];

const INCREMENTS = {
  hour: [1, 2, 3, 4, 6, 8, 12],
  minute: [1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30],
  second: [1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30],
} as const;

describe('round', () => {
  it('15分単位に丸める（デフォルトは四捨五入）', () => {
    expect(round('20:37:30' as Time, { unit: 'minute', increment: 15 })).toBe(
      '20:45:00',
    );
    expect(round('20:37:29' as Time, { unit: 'minute', increment: 15 })).toBe(
      '20:30:00',
    );
  });

  it('丸めて24時になれば0時', () => {
    expect(round('23:59:30' as Time, { unit: 'minute' })).toBe('00:00:00');
  });

  it('Temporal の PlainTime.round と同じ（抜き取り）', () => {
    const random = createRandom(506);
    const units = ['hour', 'minute', 'second'] as const;
    for (let index = 0; index < SAMPLE_COUNT; index += 1) {
      const time = randomPlainTime(random);
      const unit = units[randomInt(random, 0, 2)] ?? 'second';
      const increments = INCREMENTS[unit];
      const options: RoundOptions = {
        unit,
        increment: increments[randomInt(random, 0, increments.length - 1)] ?? 1,
        mode: MODES[randomInt(random, 0, MODES.length - 1)] ?? 'trunc',
      };
      expect(round(time.toString() as Time, options)).toBe(
        time
          .round({
            smallestUnit: unit,
            roundingIncrement: options.increment,
            roundingMode: options.mode,
          })
          .toString(),
      );
    }
  });

  it('正しくないオプションは RangeError', () => {
    expect(() =>
      round('20:30:00' as Time, { unit: 'minute', increment: 7 }),
    ).toThrow(RangeError);
  });
});
