import type { Language } from './docsTypes';

/**
 * 言語ごとの README のファイル名
 */
const readmeFiles: Record<Language, string> = {
  en: 'README.md',
  ja: 'README.ja.md',
};

export default readmeFiles;
