import fs from 'fs';
import type { DocText, Translations } from './types';

/**
 * 英訳のファイル
 */
export const TRANSLATIONS_FILE = 'translations/en.json';

/**
 * 英訳のファイルを読む。無ければ空
 */
export function readTranslations(): Translations {
  return fs.existsSync(TRANSLATIONS_FILE)
    ? (JSON.parse(fs.readFileSync(TRANSLATIONS_FILE, 'utf8')) as Translations)
    : {};
}

/**
 * 英訳のファイルを書く
 * @param translations 英訳
 */
export function writeTranslations(translations: Translations) {
  fs.writeFileSync(
    TRANSLATIONS_FILE,
    JSON.stringify(translations, null, 2) + '\n',
  );
}

/**
 * 今の説明に合わせて、英訳を作り直す
 * - 日本語が同じなら、英訳をそのまま使う。同じ日本語の英訳がほかにあれば、それを入れる（名前を変えた場合も引き継がれる）
 * - 日本語が変わっていれば、英訳を空にし、前の組を `previous` に残す
 * - 無くなった説明は消す
 * @param texts 今の説明
 * @param translations 今の英訳
 */
export function syncTranslations(
  texts: readonly DocText[],
  translations: Translations,
): Translations {
  const dictionary = createDictionary(translations);
  const result: Translations = {};
  const sorted = [...texts].sort((a, b) => (a.key < b.key ? -1 : 1));
  for (const { key, text } of sorted) {
    const current = translations[key];
    const en = dictionary.get(text) ?? '';
    const previous =
      current && current.ja !== text && current.en
        ? { ja: current.ja, en: current.en }
        : current?.previous;
    result[key] = { ja: text, en, ...(!en && previous && { previous }) };
  }
  return result;
}

/**
 * 日本語から英訳を引く表を作る。未訳は入れない
 * @param translations 英訳
 * @throws {Error} 同じ日本語に、違う英訳がある場合
 */
export function createDictionary(translations: Translations) {
  const dictionary = new Map<string, string>();
  for (const [key, { ja, en }] of Object.entries(translations)) {
    if (!en) {
      continue;
    }
    const existing = dictionary.get(ja);
    if (existing !== undefined && existing !== en) {
      throw new Error(
        `The same Japanese text has different translations: ${key}\n  ${ja}\n  - ${existing}\n  - ${en}`,
      );
    }
    dictionary.set(ja, en);
  }
  return dictionary;
}

/**
 * 英訳が無い、または日本語が変わって古くなった説明の名前を返す
 * @param texts 今の説明
 * @param translations 英訳
 */
export function findUntranslated(
  texts: readonly DocText[],
  translations: Translations,
) {
  return texts
    .filter(({ key, text }) => {
      const translation = translations[key];
      return !translation?.en || translation.ja !== text;
    })
    .map(({ key }) => key);
}
