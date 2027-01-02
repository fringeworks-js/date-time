import fs from 'fs';
import applyTranslations from './docs/applyTranslations';
import collectTexts from './docs/collectTexts';
import createDocs from './docs/createDocs';
import createProject from './docs/createProject';
import type { Language } from './docs/docsTypes';
import findInvalidSummaries from './docs/findInvalidSummaries';
import readmeFiles from './docs/readmeFiles';
import replaceApiTables from './docs/replaceApiTables';
import {
  createDictionary,
  findUntranslated,
  readTranslations,
  syncTranslations,
  TRANSLATIONS_FILE,
  writeTranslations,
} from './docs/translations';
import docsConfig from './docsConfig';

// JSDoc の説明を集め、概要の決まりに合っているかを調べる
const { project, declaredTypes } = await createProject('ja');
const texts = collectTexts(project);
const invalid = findInvalidSummaries(texts);
if (invalid.length) {
  throw new Error(
    `1行目を概要だけにし（句点は付けない）、1行空けてから詳細を書いてください:\n  ${invalid.join('\n  ')}`,
  );
}

// 英訳のファイルに入れ、未訳の件数を出す
const translations = syncTranslations(texts, readTranslations());
fs.mkdirSync('translations', { recursive: true });
writeTranslations(translations);

const untranslated = findUntranslated(texts, translations).length;
const changed = Object.values(translations).filter(
  ({ previous }) => previous,
).length;
console.log(
  `${TRANSLATIONS_FILE}: 説明 ${texts.length}件、未訳 ${untranslated}件（うち、日本語が変わったもの ${changed}件）`,
);

// README の関数の一覧の表を作り直す。英語は、読んだものの説明を英訳に置き換えてから作るので、日本語を先にする
for (const language of ['ja', 'en'] satisfies Language[]) {
  const readmeFile = readmeFiles[language];
  if (language === 'en') {
    if (untranslated) {
      console.log(`${readmeFile}: 未訳があるため、更新しない`);
      break;
    }
    applyTranslations(texts, createDictionary(translations));
  }
  const readme = fs.readFileSync(readmeFile, 'utf8').replaceAll('\r\n', '\n');
  const nextReadme = replaceApiTables(
    readme,
    createDocs(project, language, '', { ...docsConfig, declaredTypes }),
  );
  if (nextReadme !== readme) {
    fs.writeFileSync(readmeFile, nextReadme);
  }
  console.log(
    `${readmeFile}: ${nextReadme === readme ? '変更なし' : '関数の一覧を更新'}`,
  );
}
