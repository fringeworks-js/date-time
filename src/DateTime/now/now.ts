import { fromWallClockChecked } from '../../_internal/_dateTime';
import { createInvalidOptionError } from '../../_internal/_errors';
import { LOCAL_TIME_ZONE, getWallClock } from '../../_internal/_wallClock';
import type { DateTime } from '../types';
import type { NowOptions } from './types';

/**
 * 今の日時
 * `timeZone` を省くと、実行している環境のローカルの日時になる。
 * デフォルトは分まで（秒は 0）。秒まで欲しいときは `{ smallestUnit: 'second' }` を渡す
 * @param options 場所と細かさのオプション
 * @returns 今の日時
 * @throws {RangeError} オプションが正しくない場合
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
