import { fromWallClockChecked } from '../../_internal/_dateTime';
import { createInvalidOptionError } from '../../_internal/_errors';
import { LOCAL_TIME_ZONE, getWallClock } from '../../_internal/_wallClock';
import type { DateTime } from '../types';
import type { NowOptions } from './types';

/**
 * 現在の日時
 *
 * `timeZone` を省略すると、実行環境のタイムゾーンでの日時になる。
 * デフォルトでは分まで取得する（秒は 0）。秒まで必要なときは `{ smallestUnit: 'second' }` を指定する。
 * @param options タイムゾーンと最小の単位のオプション
 * @returns 現在の日時
 * @throws {RangeError} オプションが不正な場合
 */
export default function now(options: NowOptions = {}): DateTime {
  const { smallestUnit = 'minute' } = options;
  if (smallestUnit !== 'minute' && smallestUnit !== 'second') {
    throw createInvalidOptionError(
      'smallestUnit',
      smallestUnit,
      "'minute' or 'second'",
    );
  }
  const wallClock = getWallClock(
    new Date(),
    options.timeZone ?? LOCAL_TIME_ZONE,
  );
  if (smallestUnit === 'minute') {
    wallClock.second = 0;
  }
  return fromWallClockChecked(wallClock);
}
