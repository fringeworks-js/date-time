/**
 * 説明の言語
 */
export type Language = 'ja' | 'en';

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

/**
 * 公開用の JSON の、引数・プロパティ
 */
export type DocsField = {
  name: string;
  type: string;
  optional?: true;
  description?: string;
};

/**
 * 公開用の JSON の、呼び出し方1つ
 */
export type DocsSignature = {
  /**
   * 関数と引数の名前（`getRange(yearMonth, options)` など）
   */
  signature: string;
  description?: string;
  params: DocsField[];
  returns: { type: string; description?: string };
  throws?: { type?: string; description: string }[];
  deprecated?: string;
};

/**
 * 公開用の JSON の関数。呼び出し方が複数あるときは、2つ目からを `overloads` に入れる
 */
export type DocsFunction = DocsSignature & {
  name: string;
  overloads?: DocsSignature[];
};

/**
 * 公開用の JSON の型
 */
export type DocsType = {
  name: string;

  /**
   * 型の中身。プロパティだけの型では、`properties` と同じなので省く
   */
  type?: string;
  description?: string;
  properties?: DocsField[];
  deprecated?: string;
};

/**
 * 公開用の JSON（`docs/ja.json`・`docs/en.json`）
 */
export type Docs = {
  version: string;
  language: Language;
  namespaces: {
    name: string;
    functions: DocsFunction[];
    types: DocsType[];
  }[];

  /**
   * 名前空間の外の型（共通のオプションなど）
   */
  types: DocsType[];
};
