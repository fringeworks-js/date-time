/**
 * タイムスタンプに変換できるオブジェクト（Temporal の `Instant` もそのまま渡すことができる）
 */
export type Fields = {
  /**
   * エポック（1970-01-01T00:00:00Z）からのミリ秒
   */
  epochMilliseconds: number;
};
