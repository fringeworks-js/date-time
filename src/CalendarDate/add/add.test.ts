import { Temporal } from 'temporal-polyfill';
import {
  SAMPLE_COUNT,
  createRandom,
  randomInt,
  randomPlainDate,
} from '../../../test/random';
import type { DurationLike as DateTimeDurationLike } from '../../DateTime/add/types';
import type { CalendarDate } from '../types';
import add from './add';
import type { DurationLike } from './types';

const date = (value: string) => value as CalendarDate;

describe('add', () => {
  it('日・週を足し引きする', () => {
    expect(add(date('2026-12-31'), { days: 1 })).toBe('2027-01-01');
    expect(add(date('2026-03-01'), { days: -1 })).toBe('2026-02-28');
    expect(add(date('2026-12-03'), { weeks: 2 })).toBe('2026-12-17');
  });

  it('月末に月を足すと、足した先に同じ日が無ければ末日にする', () => {
    expect(add(date('2026-01-31'), { months: 1 })).toBe('2026-02-28');
    expect(add(date('2024-01-31'), { months: 1 })).toBe('2024-02-29');
    expect(add(date('2024-02-29'), { years: 1 })).toBe('2025-02-28');
    expect(add(date('2026-03-31'), { months: -1 })).toBe('2026-02-28');
  });

  it('年→月→日の順で足す', () => {
    // 1月31日に1か月足して2月28日、それから1日足して3月1日
    expect(add(date('2026-01-31'), { months: 1, days: 1 })).toBe('2026-03-01');
  });

  it('何も足さなければ同じ日付', () => {
    expect(add(date('2026-12-03'), {})).toBe('2026-12-03');
  });

  it(`抜き取りの ${SAMPLE_COUNT} 組で Temporal の add と同じ`, () => {
    const random = createRandom(1);
    let mismatches = 0;
    for (let index = 0; index < SAMPLE_COUNT; index += 1) {
      const start = randomPlainDate(random);
      // Temporal の長さは、単位の符号を揃える必要がある
      const sign = random() < 0.5 ? -1 : 1;
      const duration = {
        years: sign * randomInt(random, 0, 50),
        months: sign * randomInt(random, 0, 30),
        weeks: sign * randomInt(random, 0, 10),
        days: sign * randomInt(random, 0, 1000),
      };
      const expected = start.add(duration).toString();
      if (add(date(start.toString()), duration) !== expected) {
        mismatches += 1;
      }
    }
    expect(mismatches).toBe(0);
  });

  it('0001〜9999 年を外れたら RangeError', () => {
    expect(() => add(date('9999-12-31'), { days: 1 })).toThrow(
      'The resulting CalendarDate is out of range. Years must be between 0001 and 9999.',
    );
    expect(() => add(date('0001-01-01'), { months: -1 })).toThrow(RangeError);
    expect(add(date('0001-01-01'), { days: 0 })).toBe('0001-01-01');
    expect(
      add(date('0001-01-01'), {
        days: Temporal.PlainDate.from('0001-01-01').until('9999-12-31').days,
      }),
    ).toBe('9999-12-31');
  });

  it('整数でない長さは RangeError', () => {
    expect(() => add(date('2026-12-03'), { days: 1.5 })).toThrow(
      'Invalid days: 1.5. Expected an integer.',
    );
    expect(() => add(date('2026-12-03'), { months: Number.NaN })).toThrow(
      RangeError,
    );
  });

  it('型に無い単位は型エラーで、実行時は無視する', () => {
    const mixed = { days: 1, hours: 48 };
    const dateTimeDuration: DateTimeDurationLike = { days: 1, hours: 48 };
    // @ts-expect-error 変数を経由しても、型に無い単位（hours）は型エラー
    expect(add(date('2026-12-03'), mixed)).toBe('2026-12-04');
    // @ts-expect-error ほかの名前空間の長さの型も、型に無い単位を持てば型エラー
    expect(add(date('2026-12-03'), dateTimeDuration)).toBe('2026-12-04');
    const duration: DurationLike = { days: 1 };
    expect(add(date('2026-12-03'), duration)).toBe('2026-12-04');
  });
});
