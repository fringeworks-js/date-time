import { fromExtendedSecondsChecked } from '../../_internal/_extendedTime';
import { toExtendedSeconds } from '../../_internal/_timeRange';
import type { Extended, TimeRange } from '../types';

/**
 * 終わりが始まりより後になるように、24時を超える時刻で表す（表示に使う）
 * `{ start: '18:00:00', end: '02:00:00' }` は `{ start: '18:00:00', end: '26:00:00' }`。
 * 開いた始まりは `'00:00:00'`、開いた終わりは `'24:00:00'`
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
