import createTsdownConfig from '@fringeworks/dev/createTsdownConfig';
import fs from 'fs';
import path from 'path';
import type { UserConfig } from 'tsdown';
import { fileURLToPath } from 'url';

/**
 * ルートの index で、型と同じ名前で export する名前空間（`export * as YearMonth from './YearMonth';`）
 */
const NAMESPACE_EXPORT = /^export \* as (\w+) from '\.\/(\w+)';$/gm;

/**
 * 型の宣言ファイルの拡張子と、名前空間のモジュールの拡張子
 */
const DECLARATION_FILES = [
  { file: 'index.d.mts', extension: 'mjs' },
  { file: 'index.d.cts', extension: 'cjs' },
] as const;

/**
 * このパッケージのディレクトリ（ビルドを実行した場所に左右されないよう、設定ファイルの位置から求める）
 */
const PACKAGE_DIR = path.dirname(fileURLToPath(import.meta.url));

/**
 * ビルドの結果の型の宣言ファイルに、型と同じ名前の名前空間の export を足す\
 * rolldown-plugin-dts（0.31.0）は、名前空間と同じ名前の型があると、名前空間の再エクスポートを型の宣言ファイルから落とす\
 * JavaScript には名前空間が残るので、型の宣言ファイルだけを直す。すでに名前空間が export されていれば何もしない\
 * 直せなかったとき（index の書き方が変わって名前空間が見つからない、直したあとも export が無い）はエラーにし、
 * 名前空間の型が無い dist を公開しないようにする
 * @param outDir 出力先のディレクトリ
 */
function restoreNamespaceExports(outDir: string) {
  const source = fs.readFileSync(
    path.join(PACKAGE_DIR, 'src/index.ts'),
    'utf8',
  );
  const namespaces = [...source.matchAll(NAMESPACE_EXPORT)].map(
    ([, name, dir]) => ({ name: name!, dir: dir! }),
  );
  if (!namespaces.length) {
    throw new Error(
      'No namespace exports (export * as X from "./X";) were found in src/index.ts. Update NAMESPACE_EXPORT in tsdown.config.ts.',
    );
  }
  let found = false;
  for (const { file, extension } of DECLARATION_FILES) {
    const filePath = path.join(outDir, file);
    if (!fs.existsSync(filePath)) {
      continue;
    }
    found = true;
    let content = fs.readFileSync(filePath, 'utf8');
    const lines = namespaces
      .filter(({ name }) => !_hasNamespaceExport(content, name))
      .map(
        ({ name, dir }) =>
          `export * as ${name} from "./${dir}/index.${extension}";`,
      );
    if (lines.length) {
      content = content.replace(/\n?$/, '\n') + lines.join('\n') + '\n';
      fs.writeFileSync(filePath, content);
    }
    const missing = namespaces.filter(
      ({ name }) => !_hasNamespaceExport(content, name),
    );
    if (missing.length) {
      throw new Error(
        `${file} does not export the namespaces: ${missing.map(({ name }) => name).join(', ')}.`,
      );
    }
  }
  if (!found) {
    throw new Error(
      `No declaration files (${DECLARATION_FILES.map(({ file }) => file).join(', ')}) were found in ${outDir}.`,
    );
  }
}

/**
 * 型の宣言ファイルが、名前空間を値として export しているか
 * `export * as name from` か、`export { name }`・`export { ... as name }`（`type` を付けたものを除く）で判定する
 * @param content 型の宣言ファイルの内容
 * @param name 名前空間の名前
 */
function _hasNamespaceExport(content: string, name: string) {
  if (content.includes(`export * as ${name} from`)) {
    return true;
  }
  return [...content.matchAll(/export \{([^}]*)\}/g)].some(([, specifiers]) =>
    specifiers!
      .split(',')
      .map((specifier) => specifier.trim())
      .some(
        (specifier) =>
          !specifier.startsWith('type ') &&
          (specifier === name || specifier.endsWith(` as ${name}`)),
      ),
  );
}

const config: UserConfig = createTsdownConfig();

export default {
  ...config,
  hooks: {
    'build:done': ({ options }) => {
      restoreNamespaceExports(options.outDir);
    },
  },
} satisfies UserConfig;
