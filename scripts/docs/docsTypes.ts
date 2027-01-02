/**
 * 説明の言語
 */
export type Language = 'ja' | 'en';

/**
 * 公開用の JSON の、引数・プロパティ
 */
export type DocsField = {
  name: string;

  /**
   * 読む人に見せる型。公開していない型の名前は含まない
   */
  type: string;
  optional?: true;
  description?: string;

  /**
   * オプションの引数の、すべてのプロパティ（合成した型や `Omit` なども開いたもの）。ほかの引数とプロパティには無い
   */
  properties?: DocsField[];
};

/**
 * 公開用の JSON の、呼び出し方1つ
 */
export type DocsSignature = {
  /**
   * 関数と引数の名前。省略できる引数には `?` を付ける（`getRange(yearMonth, options?)` など）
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
   * 型の中身。`properties` で表せる型では省く
   */
  type?: string;
  description?: string;

  /**
   * すべてのプロパティ（合成した型や `Omit` なども開いたもの）。ソースに書いた順に並ぶ
   */
  properties?: DocsField[];
  deprecated?: string;
};

/**
 * 公開用の JSON の、関数と型の集まり。名前空間の中でも外でも同じ形にする
 */
export type DocsMembers = {
  functions: DocsFunction[];
  types: DocsType[];
};

/**
 * 公開用の JSON の名前空間
 */
export type DocsNamespace = DocsMembers & {
  name: string;
};

/**
 * 公開用の JSON（`docs/ja.json`・`docs/en.json`）
 *
 * 一番上の `functions`・`types` には、名前空間の外のものを入れる。名前空間の無いパッケージでは、`namespaces` が空になる
 */
export type Docs = DocsMembers & {
  version: string;
  language: Language;
  namespaces: DocsNamespace[];
};
