import type { TimeZoneOptions } from '../../types';

/**
 * `DateTime.now` のオプション
 */
export type NowOptions = TimeZoneOptions & {
  /**
   * 取得する値の最小の単位。デフォルトは `'minute'`（秒は 0）
   *
   * 画面に表示・保存する日時は分までのことが多いため、分をデフォルトにしている。
   */
  smallestUnit?: 'minute' | 'second';
};
