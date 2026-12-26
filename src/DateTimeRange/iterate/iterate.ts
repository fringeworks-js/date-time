import { fromSecondNumberChecked } from '../../_internal/_dateTime';
import { toBoundedSeconds } from '../../_internal/_dateTimeRange';
import { toStepSeconds } from '../../_internal/_range';
import type { DateTime } from '../../DateTime/types';
import type { DateTimeRange } from '../types';
import type { Step } from './types';

/**
 * 範囲の日時を、一定の間隔で順に返す（終わりは含まない）
 * @param range 日時の範囲
 * @param step 刻み（`{ minutes: 30 }` など）
 * @returns 日時を返す generator
 * @throws {RangeError} 開いた範囲の場合や、刻みが正の長さでない場合、秒の整数にならない場合
 */
export default function* iterate(
  range: DateTimeRange,
  step: Step,
): Generator<DateTime, void, undefined> {
  const stepSeconds = toStepSeconds(step, {
    weeks: 604_800,
    days: 86_400,
    hours: 3600,
    minutes: 60,
    seconds: 1,
  });
  const [start, end] = toBoundedSeconds(range);
  for (let seconds = start; seconds < end; seconds += stepSeconds) {
    yield fromSecondNumberChecked(seconds);
  }
}
