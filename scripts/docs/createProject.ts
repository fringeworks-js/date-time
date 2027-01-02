import { Application, TSConfigReader } from 'typedoc';
import readmeFiles from './readmeFiles';
import type { Language } from './types';

/**
 * TypeDoc でソースを読み、説明と型の情報を作る
 * 説明はソースの JSDoc のまま（日本語）
 * @param language サイトの画面の文言と、最初のページに出す README の言語
 */
export default async function createProject(language: Language) {
  const app = await Application.bootstrap(
    {
      name: '@fringeworks/date-time',
      entryPoints: ['src/index.ts'],
      tsconfig: 'tsconfig.json',
      readme: readmeFiles[language],
      lang: language,
      excludeInternal: true,
      // 例外の種類（`@throws {RangeError}`）を残す
      preservedTypeAnnotationTags: ['@throws'],
      disableGit: true,
      disableSources: true,
      logLevel: 'Warn',
    },
    [new TSConfigReader()],
  );
  const project = await app.convert();
  if (!project || app.logger.hasErrors()) {
    throw new Error('TypeDoc could not read the sources.');
  }
  return { app, project };
}
