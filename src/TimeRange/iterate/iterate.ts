import { toStepSeconds } from '../../_internal/_range';
import { wrapToTime } from '../../_internal/_time';
import { toExtendedSeconds } from '../../_internal/_timeRange';
import type { Time } from '../../Time/types';
import type { TimeRange } from '../types';
import type { Step } from './types';

/**
 * 範囲の時刻を、一定の間隔で順に返す（終わりは含まない）
 * `iterate({ start: '09:00:00', end: '12:00:00' }, { minutes: 30 })` は 09:00・09:30 … 11:30。
 * 日をまたぐ範囲では、0時を過ぎた時刻も続けて返す
 * @param range 時刻の範囲
 * @param step 刻み（`{ minutes: 30 }` など）
 * @returns 時刻を返す generator
 * @throws {RangeError} 刻みが正の長さでない場合や、秒の整数にならない場合
 */
export default function* iterate(
  range: TimeRange,
  step: Step,
): Generator<Time, void, undefined> {
  const stepSeconds = toStepSeconds(step, {
    hours: 3600,
    minutes: 60,
    seconds: 1,
  });
  const [start, end] = toExtendedSeconds(range);
  for (let seconds = start; seconds < end; seconds += stepSeconds) {
    yield wrapToTime(seconds);
  }
}
