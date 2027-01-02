import type { Brand } from './_brand';

/**
 * 年や年月までしか分からない日付のうち、年だけの値（`'2026'`）
 * 名前空間は作らず、`PartialDate` の型の一部としてだけ使う
 */
export type PartialDateYear = Brand<string, 'PartialDateYear'>;

/**
 * `T` のキーのうち `S` に無いものを `never` にした型（余分なキーを型エラーにする）
 * `add` の長さで使う。オブジェクトリテラルの余分なキーは TypeScript がもともと弾くが、
 * 変数を経由した値や、ほかの名前空間の長さの型（`DateTime.DurationLike` を `CalendarDate.add` に渡すなど）は弾かないため。
 * 型だけの確かめで、実行時は余分なキーを無視する
 */
export type NoExtraKeys<T, S> = T & Record<Exclude<keyof T, keyof S>, never>;
