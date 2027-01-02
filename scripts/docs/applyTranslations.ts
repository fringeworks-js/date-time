import type { DocText } from './types';

/**
 * TypeDoc で読んだものの説明を、英訳に置き換える。未訳の説明は日本語のまま残す
 * @param texts 集めた説明
 * @param dictionary 日本語から英訳を引く表
 */
export default function applyTranslations(
  texts: readonly DocText[],
  dictionary: ReadonlyMap<string, string>,
) {
  for (const { text, setText } of texts) {
    setText?.(dictionary.get(text) ?? text);
  }
}
