import { createInvalidOptionError } from '../../_internal/_errors';
import { formatTime } from '../../_internal/_time';
import { getWallClock, LOCAL_TIME_ZONE } from '../../_internal/_wallClock';
import type { Time } from '../types';
import type { NowOptions } from './types';

/**
 * 現在の時刻
 *
 * `timeZone` を省略すると、実行環境のタイムゾーンでの時刻になる。
 * デフォルトでは分まで取得する（秒は 0）。秒まで必要なときは `{ smallestUnit: 'second' }` を指定する。
 * @param options タイムゾーンと最小の単位のオプション
 * @returns 現在の時刻
 * @throws {RangeError} オプションが不正な場合
 */
export default function now(options: NowOptions = {}): Time {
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
  return formatTime(wallClock) as Time;
}
