import { toStepSeconds } from '../../_internal/_range';
import { wrapToTime } from '../../_internal/_time';
import { toSecondsWithin } from '../../_internal/_timeRange';
import type { Time } from '../../Time/types';
import type { IncludeEndOptions } from '../../types';
import type { TimeRange } from '../types';
import type { Step } from './types';

/**
 * 範囲の時刻を、一定の間隔で順に返す（終了は含まない）
 *
 * `iterate({ start: '09:00:00', end: '12:00:00' }, { minutes: 30 })` は 09:00・09:30 … 11:30 を返す。
 * 日付をまたぐ範囲では、0時以降の時刻も続けて返す。
 * `includeEnd: true` を指定すると、間隔がちょうど終了時刻に届くときは終了時刻も返す（上の例なら 12:00 も返す）。
 * @param range 時刻の範囲
 * @param step 間隔（`{ minutes: 30 }` など）
 * @param options 終了を含めるかどうか
 * @returns 時刻を返す generator
 * @throws {RangeError} 間隔が 0 以下の場合や、秒の整数にならない場合
 */
export default function* iterate(
  range: TimeRange,
  step: Step,
  options: IncludeEndOptions = {},
): Generator<Time, void, undefined> {
  const stepSeconds = toStepSeconds(step, {
    hours: 3600,
    minutes: 60,
    seconds: 1,
  });
  const [start, limit] = toSecondsWithin(range, options.includeEnd);
  for (let seconds = start; seconds < limit; seconds += stepSeconds) {
    yield wrapToTime(seconds);
  }
}
