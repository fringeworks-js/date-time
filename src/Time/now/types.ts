import type { TimeZoneOptions } from '../../types';

/**
 * `Time.now` のオプション
 */
export type NowOptions = TimeZoneOptions & {
  /**
   * どこまでの細かさで取るか。デフォルトは `'minute'`（秒は 0）
   * 入力欄の初期値や記録の時刻は分までのことが多いので、分を既定にした
   */
  smallestUnit?: 'minute' | 'second';
};
