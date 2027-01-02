import type { Brand } from '../_internal/_brand';

/**
 * 月日（`'12-03'`）
 *
 * 毎年繰り返す値（Temporal の `PlainMonthDay` に相当）。誕生日・記念日や、「毎年12月3日」の設定に使う。
 * いずれかの年に実在する月日で、2月29日も含む。
 * 値は文字列なので、`===` で比較でき、文字列のまま並べ替えることができる（1月始まりの順）。
 * 外部から受け取った文字列は `MonthDay.from` か `MonthDay.isValid` で検証してから使う。
 */
export type MonthDay = Brand<string, 'MonthDay'>;
