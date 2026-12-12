import { createRandom, randomInt, SAMPLE_COUNT } from '../../../test/random';
import { randomPlainDateTime } from '../../../test/randomDateTime';
import type { RoundingMode, RoundOptions } from '../../types';
import type { DateTime } from '../types';
import round from './round';

const dateTime = (value: string) => value as DateTime;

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
    expect(
      round(dateTime('2026-12-03T20:37:30'), { unit: 'minute', increment: 15 }),
    ).toBe('2026-12-03T20:45:00');
    expect(
      round(dateTime('2026-12-03T20:37:29'), { unit: 'minute', increment: 15 }),
    ).toBe('2026-12-03T20:30:00');
  });

  it('丸めて24時になれば次の日の0時', () => {
    expect(round(dateTime('2026-12-31T23:59:30'), { unit: 'minute' })).toBe(
      '2027-01-01T00:00:00',
    );
  });

  it('halfEven は、ちょうど半分なら偶数の倍数に寄せる', () => {
    expect(
      round(dateTime('2026-12-03T20:30:00'), {
        unit: 'hour',
        mode: 'halfEven',
      }),
    ).toBe('2026-12-03T20:00:00');
    expect(
      round(dateTime('2026-12-03T21:30:00'), {
        unit: 'hour',
        mode: 'halfEven',
      }),
    ).toBe('2026-12-03T22:00:00');
  });

  it('正しくないオプションは RangeError', () => {
    const value = dateTime('2026-12-03T20:30:00');
    expect(() => round(value, { unit: 'minute', increment: 7 })).toThrow(
      'Invalid increment: 7. Expected an integer that divides 60 and is less than it.',
    );
    expect(() => round(value, { unit: 'hour', increment: 24 })).toThrow(
      RangeError,
    );
    expect(() => round(value, { unit: 'day' as unknown as 'hour' })).toThrow(
      RangeError,
    );
    expect(() =>
      round(value, { unit: 'hour', mode: 'up' as unknown as 'ceil' }),
    ).toThrow(RangeError);
    expect(() => round(value, undefined as unknown as RoundOptions)).toThrow(
      RangeError,
    );
    expect(() =>
      round(dateTime('9999-12-31T23:59:59'), { unit: 'minute' }),
    ).toThrow(RangeError);
  });

  it(`抜き取りの ${SAMPLE_COUNT} 組で Temporal の round と同じ`, () => {
    const random = createRandom(17);
    let mismatches = 0;
    for (let index = 0; index < SAMPLE_COUNT; index += 1) {
      const start = randomPlainDateTime(random);
      const unit = (['hour', 'minute', 'second'] as const)[index % 3] ?? 'hour';
      const increments = INCREMENTS[unit];
      const increment =
        increments[randomInt(random, 0, increments.length - 1)] ?? 1;
      const mode = MODES[randomInt(random, 0, MODES.length - 1)] ?? 'trunc';
      const expected = start
        .round({
          smallestUnit: unit,
          roundingIncrement: increment,
          roundingMode: mode,
        })
        .toString();
      if (
        round(dateTime(start.toString()), { unit, increment, mode }) !==
        expected
      ) {
        mismatches += 1;
      }
    }
    expect(mismatches).toBe(0);
  });
});
