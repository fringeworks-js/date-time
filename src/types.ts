import type { DayOfWeek } from './DayOfWeek/types';
import type { Month } from './Month/types';

/**
 * 年度の定義のオプション
 * 組織で1つの値を定数にして、関数をまたいで渡すことを想定している
 * （`const fiscal = { startMonth: 10, naming: 'endYear' } as const;`）
 */
export type FiscalYearOptions = {
  /**
   * 年度の始まりの月（1〜12）
   * デフォルトは `4`（4月始まり）。四半期もこの月から数える
   */
  startMonth?: Month;

  /**
   * 年度を何年と呼ぶか
   * - `'startYear'`: 始まりの年で呼ぶ（2026年4月〜2027年3月は 2026年度。デフォルト）
   * - `'endYear'`: 終わりの年で呼ぶ（日本の決算の「2027年3月期」、米国の「FY2027」）
   *
   * `startMonth` が `1` のときは年度と暦の年が重なるので、どちらでも暦の年と同じになる
   */
  naming?: 'startYear' | 'endYear';
};

/**
 * 丸め方
 * numeric-string の `RoundingMode` と同じ名前（Temporal の `roundingMode` と同じ）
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
   * 刻み（`unit` が `'minute'` で `15` なら15分単位）
   * 上の単位を割り切れる数にする（時は24、分・秒は60を割り切れ、それより小さい数）。デフォルトは `1`
   */
  increment?: number;

  /**
   * 丸め方。デフォルトは `'halfExpand'`（四捨五入）
   */
  mode?: RoundingMode;
};

/**
 * 瞬間を、どの場所の壁時計で読むかのオプション
 */
export type TimeZoneOptions = {
  /**
   * どの場所の壁時計の日時として読むか
   * IANA のタイムゾーンの名前（`'Asia/Tokyo'` など）か `'local'`。デフォルトは `'local'`
   */
  timeZone?: string;
};

/**
 * 「今日・今月」などを取るときの、場所と1日の区切りのオプション
 * アプリで1つの値を定数にして、関数をまたいで渡すことを想定している
 */
export type DayBoundaryOptions = {
  /**
   * どの場所の壁時計で読むか
   * IANA のタイムゾーンの名前（`'Asia/Tokyo'` など）か `'local'`。デフォルトは `'local'`
   */
  timeZone?: string;

  /**
   * 1日の区切りの時（0〜23 の整数）
   * `4` なら、0時〜3時台は前の日として扱う。デフォルトは `0`（区切りなし）
   */
  dayStartHour?: number;
};

/**
 * 文字列を読むときのオプション（`from`）
 */
export type ParseOptions = {
  /**
   * `Z` 付き・オフセット付きの文字列を、どの場所の壁時計の日時として読むか
   * IANA のタイムゾーンの名前（`'Asia/Tokyo'` など）か `'local'`。
   * 指定しない場合、`Z` 付き・オフセット付きの文字列は `RangeError` になる。
   * タイムゾーンの無い文字列は、指定してもそのまま読む
   */
  timeZone?: string;

  /**
   * `'ignore'` を指定すると、オフセット付きの文字列のオフセットを捨て、書かれた時刻のまま読む
   * `timeZone` と両方を指定した場合、オフセット付きの文字列にはこちらが使われる
   */
  offset?: 'ignore';

  /**
   * 日時の文字列から日付を取り出すときの、1日の区切りの時（0〜23 の整数）
   * デフォルトは `0`（区切りなし）
   */
  dayStartHour?: number;
};

/**
 * 締め日のオプション
 */
export type ClosingDayOptions = {
  /**
   * 締め日（1〜31 の整数か、末日を表す `'last'`）
   * その月の日数より大きい日は末日として扱う。20 なら、11月21日〜12月20日が12月分になる。
   * デフォルトは `'last'`（暦の月）
   */
  closingDay?: number | 'last';
};

/**
 * 次の（前の）日付を探すときのオプション
 */
export type InclusiveOptions = {
  /**
   * 基準の日付が探している日に当たるとき、基準の日付を返すか
   * デフォルトは `false`（次の月曜を探すとき、月曜からは7日後を返す）
   */
  inclusive?: boolean;
};

/**
 * 時刻・日時の範囲を調べるときに、終わりを含めるかのオプション
 * 範囲の値は変わらない（値の `end` は、いつも「含まない終わり」）
 */
export type IncludeEndOptions = {
  /**
   * 終わりちょうどの時刻・日時も、範囲に入っていることにするか（「6:00 まで受け付け」など）
   * 終わりが開いている（`null`）範囲では何も変わらない。デフォルトは `false`
   */
  includeEnd?: boolean;
};

/**
 * 日付・年月の範囲を作るときに、渡した終わりを除くかのオプション
 */
export type ExcludeEndOptions = {
  /**
   * 渡した終わりの日・月を除き、その1つ前までの範囲にするか（宿泊のチェックアウトの日、`add` で計算した終わりなど）
   * できた範囲は、ほかの範囲と同じく両端を含む。除いた終わりは `getExclusiveEnd` で取り出せる。
   * 終わりが開いている（`null`）範囲では何も変わらない。デフォルトは `false`
   */
  excludeEnd?: boolean;
};

/**
 * 週の始まりのオプション
 */
export type WeekStartOptions = {
  /**
   * 週の始まりの曜日（ISO 8601 の 1〜7。1 が月曜、7 が日曜）
   * `Date#getDay()` と同じ `0` も日曜として受け付ける。デフォルトは `7`（日曜）
   */
  weekStartsOn?: DayOfWeek | 0;
};

/**
 * 2月29日を、うるう年でない年の日付にするときのオプション
 */
export type LeapDayOptions = {
  /**
   * うるう年でない年の2月29日をどの日にするか
   * - `'feb28'`: 2月28日（デフォルト。Temporal と同じ）
   * - `'mar1'`: 3月1日
   */
  leapDay?: 'feb28' | 'mar1';
};

/**
 * 月・月日を並べるときの、年の始まりの月のオプション
 * 年度の定義（`FiscalYearOptions`）と同じ名前だが、デフォルトは1月（数・文字列の順）
 */
export type MonthStartOptions = {
  /**
   * 年の始まりの月（1〜12）
   * デフォルトは `1`。年度の順に並べるときは `4` などを渡す
   */
  startMonth?: Month;
};
