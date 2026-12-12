import type { PartialDate } from '../types';

/**
 * 精度が分からない日付の日の数
 * @param partialDate 精度が分からない日付
 * @returns 1〜31。年・年月の精度なら `undefined`
 */
export default function getDayOfMonth(
  partialDate: PartialDate,
): number | undefined {
  return partialDate.length === 10
    ? Number(partialDate.slice(8, 10))
    : undefined;
}
