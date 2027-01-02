import type { DocText } from './types';

/**
 * 概要の決まりに合わない説明の名前を返す
 * - 1行目は概要で、句点で終えない
 * - 詳細は、1行空けてから書く
 * @param texts 説明
 */
export default function findInvalidSummaries(texts: readonly DocText[]) {
  return texts
    .filter(({ text }) => {
      const [summary = '', next = ''] = text.split('\n');
      return summary.endsWith('。') || next !== '';
    })
    .map(({ key }) => key);
}
