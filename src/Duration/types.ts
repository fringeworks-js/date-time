import type { CalendarDate } from '../CalendarDate/types';
import type { DateTime } from '../DateTime/types';

/**
 * 長さ（ミリ秒の整数。`5400000` が1時間半）
 * 週・日・時・分・秒の組で、1週 = 7日、1日 = 24時間として数える。負の数も表せる。
 * 数なので、`a + b` で足し、`<` で比べ、合計は `reduce` で求められる。
 * 年・月は日数が決まらないので、長さを作るときには使えない。表示のときに `toParts` で分ける。
 * 「3か月後」は `CalendarDate.add(date, { months: 3 })` のように、`add` に直接渡す
 */
export type Duration = number;

/**
 * 1年に届かないのに12か月分になった端数を、どの単位に入れるか
 * 1年を365日、1か月を30日と数えると、360〜364日がこれに当たる
 *
 * - `'day'` — 月は11で止め、残りを日に入れる（361日は11か月31日）
 * - `'month'` — 12か月以上の月にする（361日は12か月1日）
 * - `'year'` — 1年に繰り上げ、残りは捨てる（361日は1年）
 */
export type MonthOverflow = 'day' | 'month' | 'year';

/**
 * 年・月の数え方のオプション（`toParts`・`round` で、年・月を使うときだけ関係する）
 */
export type YearMonthOptions = {
  /**
   * 長さの起点
   * 月ごとの日数を決めるためのものなので、日時を渡しても日付だけを使う（起点が何時でも、結果は変わらない）。
   * 渡すと実際の暦で年・月に分け、`daysPerYear`・`daysPerMonth`・`monthOverflow` は使わない。
   * 起点と同じ日が無い月は末日を区切りにする（1月31日から2月28日までは1か月。`CalendarDate.add` と同じ）。
   * 負の長さでは、起点から前へ数える
   */
  relativeTo?: CalendarDate | DateTime;

  /**
   * 起点が無いときの、1年の日数。1 以上の数で、小数も使える（区切りは日に丸める）
   * デフォルトは `365`。1 より小さい数・`NaN` などを渡したときもデフォルトにする
   */
  daysPerYear?: number;

  /**
   * 起点が無いときの、1か月の日数。1 以上の数で、小数も使える（区切りは日に丸める）
   * `365 / 12` にすると、1年を12等分する。
   * デフォルトは `30`。1 より小さい数・`NaN` などを渡したときもデフォルトにする
   */
  daysPerMonth?: number;

  /**
   * 起点が無いときに、1年に届かずに12か月分になった端数を、どの単位に入れるか
   * `toParts` の `largestUnit: 'month'` では、年を使わないので関係しない。デフォルトは `'day'`
   */
  monthOverflow?: MonthOverflow;
};
