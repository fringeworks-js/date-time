import type { DayOfWeek } from './DayOfWeek/types';
import type { Month } from './Month/types';

/**
 * 年度の定義のオプション
 *
 * 組織で1つの値を定数にして、各関数に渡すことを想定している（`const fiscal = { startMonth: 10, naming: 'endYear' } as const;`）。
 */
export type FiscalYearOptions = {
  /**
   * 年度が始まる月（1〜12）
   *
   * デフォルトは `4`（4月始まり）。四半期もこの月から数える。
   */
  startMonth?: Month;

  /**
   * 年度を、開始と終了のどちらの年で呼ぶか
   *
   * - `'startYear'`: 開始の年で呼ぶ（2026年4月〜2027年3月は 2026年度。デフォルト）
   * - `'endYear'`: 終了の年で呼ぶ（日本の決算の「2027年3月期」、米国の「FY2027」）
   *
   * `startMonth` が `1` のときは年度と暦の年が一致するので、どちらでも同じ結果になる。
   */
  naming?: 'startYear' | 'endYear';
};

/**
 * 丸め方
 *
 * numeric-string の `RoundingMode` と同じ名前（Temporal の `roundingMode` と同じ）。
 * - `'trunc'`・`'floor'`: 切り捨て
 * - `'expand'`・`'ceil'`: 切り上げ
 * - `'halfExpand'`: 四捨五入
 * - `'halfEven'`: 偶数への丸め
 */
export type RoundingMode =
  'trunc' | 'expand' | 'floor' | 'ceil' | 'halfExpand' | 'halfEven';

/**
 * 丸めのオプション（`round`）
 */
export type RoundOptions = {
  /**
   * 丸める単位
   */
  unit: 'hour' | 'minute' | 'second';

  /**
   * 丸めの間隔（`unit` が `'minute'` で `15` なら15分単位）
   *
   * 1つ大きい単位を割り切れる数にする（時は24、分・秒は60を割り切れ、それより小さい数）。デフォルトは `1`。
   */
  increment?: number;

  /**
   * 丸め方。デフォルトは `'halfExpand'`（四捨五入）
   */
  mode?: RoundingMode;
};

/**
 * タイムスタンプや `Date` を日時に変換するときの、タイムゾーンのオプション
 */
export type TimeZoneOptions = {
  /**
   * 変換先のタイムゾーン
   *
   * IANA のタイムゾーン名（`'Asia/Tokyo'` など）か `'local'`。デフォルトは `'local'`。
   */
  timeZone?: string;
};

/**
 * 「今日」「今月」などを取得するときの、タイムゾーンと日付が変わる時刻のオプション
 *
 * アプリで1つの値を定数にして、各関数に渡すことを想定している。
 */
export type DayBoundaryOptions = {
  /**
   * タイムゾーン
   *
   * IANA のタイムゾーン名（`'Asia/Tokyo'` など）か `'local'`。デフォルトは `'local'`。
   */
  timeZone?: string;

  /**
   * 日付が変わる時刻（0〜23 の整数）
   *
   * `4` なら、0時〜3時台は前日として扱う。デフォルトは `0`。
   */
  dayStartHour?: number;
};

/**
 * 文字列を読み取るときのオプション（`from`）
 */
export type ParseOptions = {
  /**
   * `Z` 付き・オフセット付きの文字列を変換するタイムゾーン
   *
   * IANA のタイムゾーン名（`'Asia/Tokyo'` など）か `'local'`。
   * 省略すると、`Z` 付き・オフセット付きの文字列は `RangeError` になる。
   * タイムゾーンのない文字列は、指定しても変換しない。
   */
  timeZone?: string;

  /**
   * `'ignore'` を指定すると、オフセット付きの文字列のオフセットを無視し、書かれた時刻をそのまま使う
   *
   * `timeZone` も指定した場合、オフセット付きの文字列ではこちらを優先する。
   */
  offset?: 'ignore';

  /**
   * 日時の文字列を日付に変換するときの、日付が変わる時刻（0〜23 の整数）
   *
   * デフォルトは `0`。
   */
  dayStartHour?: number;
};

/**
 * 締め日のオプション
 */
export type ClosingDayOptions = {
  /**
   * 締め日（1〜31 の整数か、末日を表す `'last'`）
   *
   * その月の日数より大きい日は末日として扱う。20 なら、11月21日〜12月20日が12月分になる。
   * デフォルトは `'last'`（暦の月）。
   */
  closingDay?: number | 'last';
};

/**
 * 次の（前の）日付を探すときのオプション
 */
export type InclusiveOptions = {
  /**
   * 基準の日付が条件に当てはまるとき、基準の日付を返すかどうか
   *
   * デフォルトは `false`（月曜を基準に次の月曜を探すと、7日後を返す）。
   */
  inclusive?: boolean;
};

/**
 * 時刻・日時の範囲を調べるときに、終了を含めるかどうかのオプション
 *
 * 範囲の値は変わらない（`end` は常に、終了を含まない値として扱う）。
 */
export type IncludeEndOptions = {
  /**
   * 終了時刻・終了日時ちょうども、範囲に含めるかどうか（「6:00 まで受け付け」など）
   *
   * 終了のない（`null`）範囲では何も変わらない。デフォルトは `false`。
   */
  includeEnd?: boolean;
};

/**
 * 日付・年月の範囲を作るときに、終了を除くかどうかのオプション
 */
export type ExcludeEndOptions = {
  /**
   * 渡した終了の日・月を除き、その1つ前までの範囲にするかどうか（宿泊のチェックアウト日、`add` で計算した終了日など）
   *
   * 作った範囲は、ほかの範囲と同じく両端を含む。除いた日・月は `getExclusiveEnd` で取得できる。
   * 終了のない（`null`）範囲では何も変わらない。デフォルトは `false`。
   */
  excludeEnd?: boolean;
};

/**
 * 週の最初の曜日のオプション
 */
export type WeekStartOptions = {
  /**
   * 週の最初の曜日（ISO 8601 の 1〜7。1 が月曜、7 が日曜）
   *
   * `Date#getDay()` と同じ `0` も日曜として受け付ける。デフォルトは `7`（日曜）。
   */
  weekStartsOn?: DayOfWeek | 0;
};

/**
 * 2月29日の、うるう年でない年での扱いのオプション
 */
export type LeapDayOptions = {
  /**
   * うるう年でない年に、2月29日をどの日付にするか
   *
   * - `'feb28'`: 2月28日（デフォルト。Temporal と同じ）
   * - `'mar1'`: 3月1日
   */
  leapDay?: 'feb28' | 'mar1';
};

/**
 * 月・月日を並べるときの、年の最初の月のオプション
 *
 * 年度の定義（`FiscalYearOptions`）と同じ名前だが、デフォルトは1月（数値・文字列の順）。
 */
export type MonthStartOptions = {
  /**
   * 年の最初の月（1〜12）
   *
   * デフォルトは `1`。年度の順に並べるときは `4` などを指定する。
   */
  startMonth?: Month;
};
