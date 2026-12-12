import { createRandom, randomInt, SAMPLE_COUNT } from '../../../test/random';
import { randomPlainTime } from '../../../test/randomTime';
import type { Time } from '../types';
import add from './add';

describe('add', () => {
  it('日をまたいだら一周する', () => {
    expect(add('23:00:00' as Time, { hours: 2 })).toBe('01:00:00');
    expect(add('00:30:00' as Time, { minutes: -45 })).toBe('23:45:00');
    expect(add('20:30:00' as Time, {})).toBe('20:30:00');
  });

  it('Temporal の PlainTime.add と同じ（抜き取り）', () => {
    const random = createRandom(504);
    for (let index = 0; index < SAMPLE_COUNT; index += 1) {
      const time = randomPlainTime(random);
      const duration = {
        hours: randomInt(random, -100, 100),
        minutes: randomInt(random, -3000, 3000),
        seconds: randomInt(random, -200_000, 200_000),
      };
      // Temporal は符号の混ざった長さを受け付けないので、単位ごとに足す
      const expected = time
        .add({ hours: duration.hours })
        .add({ minutes: duration.minutes })
        .add({ seconds: duration.seconds });
      expect(add(time.toString() as Time, duration)).toBe(expected.toString());
    }
  });

  it('整数でない長さは RangeError', () => {
    expect(() => add('20:30:00' as Time, { hours: 0.5 })).toThrow(
      'Invalid hours: 0.5. Expected an integer.',
    );
  });
});
