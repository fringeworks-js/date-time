import type { DayOfWeek } from './_internal/_types';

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
 * 週の始まりのオプション
 */
export type WeekStartOptions = {
  /**
   * 週の始まりの曜日（ISO 8601 の 1〜7。1 が月曜、7 が日曜）
   * `Date#getDay()` と同じ `0` も日曜として受け付ける。デフォルトは `7`（日曜）
   */
  weekStartsOn?: DayOfWeek | 0;
};
