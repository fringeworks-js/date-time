import type { Instant } from '../types';
import add from './add';

describe('add', () => {
  it('経過時間を足し引きする', () => {
    expect(
      add('2026-12-03T23:30:00.000Z' as Instant, { hours: 1, milliseconds: 5 }),
    ).toBe('2026-12-04T00:30:00.005Z');
    expect(add('2026-12-03T00:00:00.000Z' as Instant, { seconds: -1 })).toBe(
      '2026-12-02T23:59:59.000Z',
    );
  });

  it('夏時間に左右されない（ニューヨークの切り替えの前に1時間足すと、壁時計は2時間進む）', () => {
    // 2026-03-08T01:30-05:00 の1時間後は 03:30-04:00
    expect(add('2026-03-08T06:30:00.000Z' as Instant, { hours: 1 })).toBe(
      '2026-03-08T07:30:00.000Z',
    );
  });

  it('範囲を外れたら・整数でない長さは RangeError', () => {
    expect(() =>
      add('9999-12-31T23:59:59.999Z' as Instant, { milliseconds: 1 }),
    ).toThrow(RangeError);
    expect(() =>
      add('2026-12-03T00:00:00.000Z' as Instant, { minutes: 0.5 }),
    ).toThrow(RangeError);
  });

  it('型に無い単位（days）は型エラーで、実行時は無視する', () => {
    const mixed = { hours: 1, days: 1 };
    // @ts-expect-error 変数を経由しても、型に無い単位は型エラー
    expect(add('2026-12-03T00:00:00.000Z' as Instant, mixed)).toBe(
      '2026-12-03T01:00:00.000Z',
    );
  });
});
