import {
  getWeekOfChecked,
  toMondayDayNumber,
  toWeekParts,
} from '../../_internal/_week';
import type { Week } from '../types';

/**
 * 2つの週の間の週を、1週ずつ順に返す（両端を含む）
 *
 * `start` が `end` より後なら入れ替え、前の週から順に返す。
 * @param start 開始の週
 * @param end 終了の週
 * @returns 週を返す generator
 */
export default function* iterate(
  start: Week,
  end: Week,
): Generator<Week, void, undefined> {
  const [first, last] = start <= end ? [start, end] : [end, start];
  const lastMonday = toMondayDayNumber(toWeekParts(last));
  for (
    let monday = toMondayDayNumber(toWeekParts(first));
    monday <= lastMonday;
    monday += 7
  ) {
    yield getWeekOfChecked(monday);
  }
}
