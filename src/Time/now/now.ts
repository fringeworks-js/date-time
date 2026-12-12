import { createInvalidOptionError } from '../../_internal/_errors';
import { formatTime } from '../../_internal/_time';
import { getWallClock, LOCAL_TIME_ZONE } from '../../_internal/_wallClock';
import type { Time } from '../types';
import type { NowOptions } from './types';

/**
 * 今の時刻
 * `timeZone` を省くと、実行している環境のローカルの時刻になる。
 * デフォルトは分まで（秒は 0）。秒まで欲しいときは `{ smallestUnit: 'second' }` を渡す
 * @param options 場所と細かさのオプション
 * @returns 今の時刻
 * @throws {RangeError} オプションが正しくない場合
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
