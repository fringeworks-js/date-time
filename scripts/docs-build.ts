import fs from 'fs';
import path from 'path';
import applyTranslations from './docs/applyTranslations';
import collectTexts from './docs/collectTexts';
import createDocs from './docs/createDocs';
import createProject from './docs/createProject';
import type { Language } from './docs/docsTypes';
import readmeFiles from './docs/readmeFiles';
import replaceApiTables from './docs/replaceApiTables';
import { removeComments, translateComments } from './docs/translateComments';
import {
  createDictionary,
  findUntranslated,
  readTranslations,
} from './docs/translations';
import docsConfig from './docsConfig';

/**
 * ビルドの結果のディレクトリ。`tsdown` のあとに実行し、中身を書き換える
 */
const DIST_DIR = 'dist';
const PACKAGE_FILE = path.join(DIST_DIR, 'package.json');

const translations = readTranslations();
const dictionary = createDictionary(translations);
const { project, declaredTypes } = await createProject('ja');
const texts = collectTexts(project);

const untranslated = findUntranslated(texts, translations);
if (untranslated.length) {
  throw new Error(
    `未訳、または英訳が古い説明が ${untranslated.length}件あります（pnpm docs:sync で確認）:\n  ${untranslated.slice(0, 5).join('\n  ')}`,
  );
}

const packageJson = JSON.parse(fs.readFileSync(PACKAGE_FILE, 'utf8')) as {
  version: string;
  exports: Record<string, unknown>;
};

// 公開用の JSON を作る。英語は、読んだものの説明を英訳に置き換えてから作るので、日本語を先にする
fs.mkdirSync(path.join(DIST_DIR, 'docs'), { recursive: true });
for (const language of ['ja', 'en'] satisfies Language[]) {
  if (language === 'en') {
    applyTranslations(texts, dictionary);
  }
  const docs = createDocs(project, language, packageJson.version, {
    ...docsConfig,
    declaredTypes,
  });
  const readmeFile = readmeFiles[language];
  const readme = fs.readFileSync(readmeFile, 'utf8').replaceAll('\r\n', '\n');
  if (replaceApiTables(readme, docs) !== readme) {
    throw new Error(
      `${readmeFile} の関数の一覧が古くなっています（pnpm docs:sync で更新）`,
    );
  }
  const docsFile = `docs/${language}.json`;
  fs.writeFileSync(path.join(DIST_DIR, docsFile), JSON.stringify(docs));
  packageJson.exports[`./${docsFile}`] = `./${docsFile}`;
}
fs.writeFileSync(PACKAGE_FILE, JSON.stringify(packageJson, null, 2) + '\n');

// 型の宣言ファイルの説明を英語にする。内部の処理（_internal）の説明は、利用者が使わないので除く
const missing = new Set<string>();
for (const file of fs.readdirSync(DIST_DIR, {
  recursive: true,
  encoding: 'utf8',
})) {
  if (!/\.d\.[mc]ts$/.test(file)) {
    continue;
  }
  const filePath = path.join(DIST_DIR, file);
  const source = fs.readFileSync(filePath, 'utf8');
  fs.writeFileSync(
    filePath,
    file.startsWith('_internal')
      ? removeComments(source)
      : translateComments(source, dictionary, (text) => missing.add(text)),
  );
}

// 英訳は揃っているので、ここで見つからない説明は集め方の漏れ
if (missing.size) {
  throw new Error(
    `集められていない説明が ${missing.size}件あります:\n${[...missing].join('\n---\n')}`,
  );
}
console.log('型の宣言ファイルの説明を英語にし、docs/*.json を追加しました');
