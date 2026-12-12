import type { Brand } from './_brand';

/**
 * 精度が分からない日付のうち、年だけの値（`'2026'`）
 * 名前空間は作らず、`PartialDate` の型の一部としてだけ使う
 */
export type PartialDateYear = Brand<string, 'PartialDateYear'>;
