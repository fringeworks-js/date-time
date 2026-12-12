import type { Brand } from '../_internal/_brand';

/**
 * 年度の四半期（`'2026-Q1'`）
 * 年の部分は年度（1〜9999）。どの月かは年度の定義（`startMonth`・`naming`）で決まり、
 * デフォルトの4月始まりなら `'2026-Q1'` は2026年4月〜6月。
 * 値は素の文字列なので、`===` で比べられ、文字列のまま並べ替えられる
 */
export type FiscalQuarter = Brand<string, 'FiscalQuarter'>;
