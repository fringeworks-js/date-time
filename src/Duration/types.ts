import type { CalendarDate } from '../CalendarDate/types';
import type { DateTime } from '../DateTime/types';

/**
 * 時間の長さ（ミリ秒の整数。`5400000` なら1時間半）
 *
 * 1日は24時間、1週は7日として数える。負の数も使用することができる。
 * 数値なので、`a + b` で加算し、`<` で比較し、合計は `reduce` で求めることができる。
 * 時刻や日時に加算するときは、`Time.add(time, { milliseconds: duration })` のように渡す。
 * 年・月は日数が一定でないため、時間の長さを作るときには使用することができない。表示するときに `toParts` で分ける。
 * 「3か月後」を求めるときは、`CalendarDate.add(date, { months: 3 })` のように `add` に直接渡す。
 */
export type Duration = number;

/**
 * 1年に届かないのに12か月分になった端数の扱い
 *
 * 1年を365日、1か月を30日と数えると、360〜364日がこれに当たる。
 *
 * - `'day'`: 月は11までにし、残りを日に入れる（361日は11か月31日）
 * - `'month'`: 12か月以上の月にする（361日は12か月1日）
 * - `'year'`: 1年に繰り上げ、残りは捨てる（361日は1年）
 */
export type MonthOverflow = 'day' | 'month' | 'year';

/**
 * 年・月の数え方のオプション（`toParts`・`round` で、年・月を使うときだけ有効）
 */
export type YearMonthOptions = {
  /**
   * 起点の日付
   *
   * 月ごとの日数を決めるために使うので、日時を渡しても日付の部分だけを使う。
   * 指定すると実際の暦で年・月に分け、`daysPerYear`・`daysPerMonth`・`monthOverflow` は無視する。
   * 起点と同じ日がない月は、末日を区切りにする（1月31日から2月28日までは1か月。`CalendarDate.add` と同じ）。
   * 負の値では、起点から前へ数える。
   */
  relativeTo?: CalendarDate | DateTime;

  /**
   * `relativeTo` を省略したときの、1年の日数。1 以上の数値で、小数も使用することができる（区切りは日単位に丸める）
   *
   * デフォルトは `365`。1 より小さい数や `NaN` などを渡した場合もデフォルトになる。
   */
  daysPerYear?: number;

  /**
   * `relativeTo` を省略したときの、1か月の日数。1 以上の数値で、小数も使用することができる（区切りは日単位に丸める）
   *
   * `365 / 12` にすると、1年を12等分する。
   * デフォルトは `30`。1 より小さい数や `NaN` などを渡した場合もデフォルトになる。
   */
  daysPerMonth?: number;

  /**
   * `relativeTo` を省略したときに、1年に届かないのに12か月分になった端数の扱い
   *
   * `toParts` の `largestUnit: 'month'` では、年を使わないので無視する。デフォルトは `'day'`。
   */
  monthOverflow?: MonthOverflow;
};
