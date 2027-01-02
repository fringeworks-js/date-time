/**
 * 説明の文章1つ
 */
export type DocText = {
  /**
   * 名前（`YearMonth.getRange`・`YearMonth.getRange.options`・`YearMonth.getRange@returns` など）
   */
  key: string;

  /**
   * 日本語の説明
   */
  text: string;

  /**
   * TypeDoc の説明を書き換える。TypeDoc に出ない型の説明には無い
   */
  setText?: (text: string) => void;
};

/**
 * 英訳のファイルの1件
 */
export type Translation = {
  /**
   * 訳した日本語の控え
   */
  ja: string;

  /**
   * 英訳。空文字列は未訳
   */
  en: string;

  /**
   * 日本語が変わる前の組。訳し直すときの参考に残し、英訳を書くと次の同期で消える
   */
  previous?: { ja: string; en: string };
};

/**
 * 英訳のファイル（キーは `DocText` の `key`）
 */
export type Translations = Record<string, Translation>;
