import { fromExtendedSecondsChecked } from '../../_internal/_extendedTime';
import { toExtendedSeconds } from '../../_internal/_timeRange';
import type { Extended, TimeRange } from '../types';

/**
 * 終了が開始より後になるように、24時を超える時刻で表す（表示用）
 *
 * `{ start: '18:00:00', end: '02:00:00' }` は `{ start: '18:00:00', end: '26:00:00' }`。
 * 開始が `null` なら `'00:00:00'`、終了が `null` なら `'24:00:00'` になる。
 * @param range 時刻の範囲
 * @returns 24時を超える時刻の範囲
 */
export default function toExtended(range: TimeRange): Extended {
  const [start, end] = toExtendedSeconds(range);
  return {
    start: fromExtendedSecondsChecked(start),
    end: fromExtendedSecondsChecked(end),
  };
}
