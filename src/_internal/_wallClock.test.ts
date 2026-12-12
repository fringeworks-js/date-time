import { Temporal } from 'temporal-polyfill';
import { SAMPLE_COUNT, createRandom, randomInt } from '../../test/random';
import { randomPlainDateTime } from '../../test/randomDateTime';
import { fromWallClock, getWallClock, toInstant } from './_wallClock';

/**
 * 夏時間などで、ずれが変わるタイムゾーン
 */
const TIME_ZONES = [
  'America/New_York',
  'Europe/London',
  'Australia/Lord_Howe',
  'America/Santiago',
  'Asia/Tokyo',
  'UTC',
] as const;

describe('_wallClock', () => {
  it('紀元前の年を、紀元の無い数と取り違えない', () => {
    const date = toInstant({
      year: 0,
      month: 12,
      day: 31,
      hour: 20,
      minute: 0,
      second: 0,
    });
    expect(getWallClock(date, 'UTC').year).toBe(0);
    expect(getWallClock(date, 'Asia/Tokyo')).toMatchObject({
      year: 1,
      month: 1,
      day: 1,
    });
    expect(
      getWallClock(
        toInstant({
          ...getWallClock(date, 'UTC'),
          year: 1,
          month: 1,
          day: 1,
          hour: 3,
        }),
        'America/New_York',
      ),
    ).toMatchObject({
      year: 0,
      month: 12,
      day: 31,
    });
  });

  it('ニューヨークの夏時間: 飛ぶ時刻は後ろへずらし、重なる時刻は早い方', () => {
    // 2026-03-08 02:00 に時計が 03:00 へ飛ぶ
    expect(
      fromWallClock(
        { year: 2026, month: 3, day: 8, hour: 2, minute: 30, second: 0 },
        'America/New_York',
      ).toISOString(),
    ).toBe('2026-03-08T07:30:00.000Z');
    // 2026-11-01 02:00 に時計が 01:00 へ戻る
    expect(
      fromWallClock(
        { year: 2026, month: 11, day: 1, hour: 1, minute: 30, second: 0 },
        'America/New_York',
      ).toISOString(),
    ).toBe('2026-11-01T05:30:00.000Z');
  });

  it('ミリ秒を足せる', () => {
    expect(
      fromWallClock(
        { year: 2026, month: 12, day: 3, hour: 20, minute: 30, second: 0 },
        'Asia/Tokyo',
        123,
      ).toISOString(),
    ).toBe('2026-12-03T11:30:00.123Z');
  });

  it(`抜き取りの日時（夏時間の切り替えの前後を多めに）で、Temporal の 'compatible' と同じ瞬間にする`, () => {
    const random = createRandom(7);
    let mismatches = 0;
    for (let index = 0; index < SAMPLE_COUNT / 5; index += 1) {
      const timeZone = TIME_ZONES[index % TIME_ZONES.length] ?? 'UTC';
      let plain = randomPlainDateTime(random, 1900, 2100);
      if (index % 2 === 0) {
        // 切り替えの前後の時刻を作る
        const transition = Temporal.ZonedDateTime.from({
          timeZone,
          year: plain.year,
          month: 1,
          day: 1,
        }).getTimeZoneTransition('next');
        if (transition !== null) {
          plain = transition
            .withTimeZone(timeZone)
            .toPlainDateTime()
            .add({ minutes: randomInt(random, -90, 90) });
        }
      }
      const expected = plain.toZonedDateTime(timeZone, {
        disambiguation: 'compatible',
      }).epochMilliseconds;
      const actual = fromWallClock(
        {
          year: plain.year,
          month: plain.month,
          day: plain.day,
          hour: plain.hour,
          minute: plain.minute,
          second: plain.second,
        },
        timeZone,
      ).getTime();
      const wallClock = getWallClock(new Date(expected), timeZone);
      const zoned =
        Temporal.Instant.fromEpochMilliseconds(expected).toZonedDateTimeISO(
          timeZone,
        );
      if (
        actual !== expected ||
        wallClock.year !== zoned.year ||
        wallClock.hour !== zoned.hour ||
        wallClock.minute !== zoned.minute
      ) {
        mismatches += 1;
      }
    }
    expect(mismatches).toBe(0);
  });
});
