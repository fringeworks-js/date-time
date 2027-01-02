import { fromSecondNumberChecked } from '../../_internal/_dateTime';
import { toBoundedSeconds } from '../../_internal/_dateTimeRange';
import { toStepSeconds } from '../../_internal/_range';
import type { DateTime } from '../../DateTime/types';
import type { IncludeEndOptions } from '../../types';
import type { DateTimeRange } from '../types';
import type { Step } from './types';

/**
 * 範囲の日時を、一定の間隔で順に返す（終了は含まない）
 *
 * `includeEnd: true` を指定すると、間隔がちょうど終了日時に届くときは終了日時も返す。
 * @param range 日時の範囲
 * @param step 間隔（`{ minutes: 30 }` など）
 * @param options 終了を含めるかどうか
 * @returns 日時を返す generator
 * @throws {RangeError} 開始または終了のない範囲の場合や、間隔が 0 以下の場合、間隔が秒の整数にならない場合
 */
export default function* iterate(
  range: DateTimeRange,
  step: Step,
  options: IncludeEndOptions = {},
): Generator<DateTime, void, undefined> {
  const stepSeconds = toStepSeconds(step, {
    weeks: 604_800,
    days: 86_400,
    hours: 3600,
    minutes: 60,
    seconds: 1,
  });
  const [start, end] = toBoundedSeconds(range);
  // 秒の整数なので、終わりを含めるときは1秒後の手前まで進める
  const limit = options.includeEnd ? end + 1 : end;
  for (let seconds = start; seconds < limit; seconds += stepSeconds) {
    yield fromSecondNumberChecked(seconds);
  }
}
