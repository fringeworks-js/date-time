import type { TimeRange } from '../TimeRange/types';
import { DAY_SECONDS } from './_dateTime';
import { toSecondOfDay } from './_time';

/**
 * 時刻の範囲を、始まりの日の0時からの秒の数 `[start, end)` にする
 * 終わりは始まりより後になる（日をまたげば24時間を足す。最大は 47:59:59 の次の手前）
 * 開いた始まりは0時、開いた終わりは24時。始まりと終わりが同じなら24時間
 * @param range 時刻の範囲
 */
export function toExtendedSeconds(range: TimeRange): [number, number] {
  const start = range.start === null ? 0 : toSecondOfDay(range.start);
  if (range.end === null) {
    return [start, DAY_SECONDS];
  }
  const end = toSecondOfDay(range.end);
  return [start, end <= start ? end + DAY_SECONDS : end];
}

/**
 * 時刻の範囲を、1日（0〜24時）の中の区間の配列にする（日をまたぐ範囲は2つに分かれる）
 * @param range 時刻の範囲
 */
export function toDaySegments(range: TimeRange): [number, number][] {
  const [start, end] = toExtendedSeconds(range);
  if (end <= DAY_SECONDS) {
    return [[start, end]];
  }
  return [
    [start, DAY_SECONDS],
    [0, end - DAY_SECONDS],
  ];
}
