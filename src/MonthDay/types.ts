import type { Brand } from '../_internal/_brand';

/**
 * 月日（`'12-03'`）
 * 毎年繰り返す周期の値（Temporal の `PlainMonthDay` に当たる）。誕生日・記念日・「毎年12月3日」の設定に使う。
 * どこかの年に実在する月日で、2月29日も正しい値。
 * 値は素の文字列なので、`===` で比べられ、文字列のまま並べ替えられる（1月始まりの順）。
 * 外から来た文字列は `MonthDay.from` か `MonthDay.isValid` で確かめてから使う
 */
export type MonthDay = Brand<string, 'MonthDay'>;
