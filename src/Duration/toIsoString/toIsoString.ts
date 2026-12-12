import { assertDuration } from '../../_internal/_durationValue';
import type { Duration } from '../types';

/**
 * 長さを ISO 8601 の長さの文字列にする（`5400` は `'PT1H30M'`）
 * いちばん大きい単位は時（1日1時間は `'PT25H'`）。Temporal は `'P1D'` をタイムゾーン付きの日時で暦の1日として扱うので、
 * 外へ出すときに日を使わないようにした。0 は `'PT0S'`、負の長さは `'-PT1H30M'`
 * @param duration 長さ（秒）
 * @returns ISO 8601 の長さの文字列
 * @throws {RangeError} 長さが正しくない場合
 */
export default function toIsoString(duration: Duration): string {
  assertDuration(duration);
  if (duration === 0) {
    return 'PT0S';
  }
  const rest = Math.abs(duration);
  const hours = Math.floor(rest / 3600);
  const minutes = Math.floor((rest % 3600) / 60);
  const seconds = rest % 60;
  const text =
    (hours > 0 ? `${String(hours)}H` : '') +
    (minutes > 0 ? `${String(minutes)}M` : '') +
    (seconds > 0 ? `${String(seconds)}S` : '');
  return `${duration < 0 ? '-' : ''}PT${text}`;
}
