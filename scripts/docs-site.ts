import applyTranslations from './docs/applyTranslations';
import collectTexts from './docs/collectTexts';
import createProject from './docs/createProject';
import type { Language } from './docs/docsTypes';
import {
  createDictionary,
  findUntranslated,
  readTranslations,
} from './docs/translations';

/**
 * API のサイトの出力先。この下に言語ごとのディレクトリを作る
 */
const SITE_DIR = 'temp/docs/site';

const translations = readTranslations();

for (const language of ['ja', 'en'] satisfies Language[]) {
  const { app, project } = await createProject(language);
  if (language === 'en') {
    const texts = collectTexts(project);
    const untranslated = findUntranslated(texts, translations).length;
    if (untranslated) {
      console.warn(`未訳の ${untranslated}件は、日本語のまま出します`);
    }
    applyTranslations(texts, createDictionary(translations));
  }
  await app.generateDocs(project, `${SITE_DIR}/${language}`);
}
