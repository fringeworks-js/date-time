import type { Brand } from '../_internal/_brand';

/**
 * ISO 8601 の週（`'2026-W49'`）
 * 月曜始まりで、その年の最初の木曜を含む週が第1週。HTML の `week` の入力欄と同じ形。
 * 年の部分は「週の年」で、年末年始は暦の年と違うことがある（`2027-01-01` は `2026-W53`）。
 * 値は素の文字列なので、`===` で比べられ、文字列のまま並べ替えられる
 */
export type Week = Brand<string, 'Week'>;
