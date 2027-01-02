import { Application, TSConfigReader } from 'typedoc';
import collectDeclaredTypes from './collectDeclaredTypes';
import type { Language } from './docsTypes';
import readmeFiles from './readmeFiles';

export type CreateProjectOptions = {
  /**
   * 公開するものを export しているファイル。デフォルトは `src/index.ts`
   */
  entryPoint?: string;

  /**
   * TypeScript の設定のファイル。デフォルトは `tsconfig.json`
   */
  tsconfig?: string;
};

/**
 * TypeDoc でソースを読み、説明と型の情報を作る
 * 説明はソースの JSDoc のまま（日本語）
 * @param language サイトの画面の文言と、最初のページに出す README の言語
 * @param options オプション
 */
export default async function createProject(
  language: Language,
  {
    entryPoint = 'src/index.ts',
    tsconfig = 'tsconfig.json',
  }: CreateProjectOptions = {},
) {
  const app = await Application.bootstrap(
    {
      name: '@fringeworks/date-time',
      entryPoints: [entryPoint],
      tsconfig,
      // プロパティを、アルファベット順でなくソースに書いた順に並べる
      sort: ['source-order'],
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
  const declaredTypes = collectDeclaredTypes(app);
  const project = await app.convert();
  if (!project || app.logger.hasErrors()) {
    throw new Error('TypeDoc could not read the sources.');
  }
  return { app, project, declaredTypes };
}
