import type { TimeZoneOptions } from '../../types';

/**
 * `DateTime.now` のオプション
 */
export type NowOptions = TimeZoneOptions & {
  /**
   * どこまでの細かさで取るか。デフォルトは `'minute'`（秒は 0）
   * 画面に出す・保存する日時は分までのことが多いので、分を既定にした
   */
  smallestUnit?: 'minute' | 'second';
};
