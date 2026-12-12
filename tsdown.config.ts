import createTsdownConfig from '@fringeworks/dev/createTsdownConfig';
import fs from 'fs';
import path from 'path';
import type { UserConfig } from 'tsdown';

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
 * ビルドの結果の型の宣言ファイルに、型と同じ名前の名前空間の export を足す\
 * rolldown-plugin-dts（0.31.0）は、名前空間と同じ名前の型があると、名前空間の再エクスポートを型の宣言ファイルから落とす\
 * JavaScript には名前空間が残るので、型の宣言ファイルだけを直す。すでに名前空間が export されていれば何もしない
 * @param outDir 出力先のディレクトリ
 */
function restoreNamespaceExports(outDir: string) {
  const source = fs.readFileSync('src/index.ts', 'utf8');
  const namespaces = [...source.matchAll(NAMESPACE_EXPORT)].map(
    ([, name, dir]) => ({ name: name!, dir: dir! }),
  );
  for (const { file, extension } of DECLARATION_FILES) {
    const filePath = path.join(outDir, file);
    if (!fs.existsSync(filePath)) {
      continue;
    }
    let content = fs.readFileSync(filePath, 'utf8');
    const lines = namespaces
      .filter(({ name }) => !_hasNamespaceExport(content, name))
      .map(
        ({ name, dir }) =>
          `export * as ${name} from "./${dir}/index.${extension}";`,
      );
    if (!lines.length) {
      continue;
    }
    content = content.replace(/\n?$/, '\n') + lines.join('\n') + '\n';
    fs.writeFileSync(filePath, content);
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
