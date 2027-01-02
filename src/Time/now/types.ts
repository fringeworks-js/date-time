import type { TimeZoneOptions } from '../../types';

/**
 * `Time.now` のオプション
 */
export type NowOptions = TimeZoneOptions & {
  /**
   * 取得する値の最小の単位。デフォルトは `'minute'`（秒は 0）
   *
   * 入力欄の初期値や記録の時刻は分までのことが多いため、分をデフォルトにしている。
   */
  smallestUnit?: 'minute' | 'second';
};
