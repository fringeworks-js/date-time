import { readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * 公開している名前空間と関数について、export の規則を検査する
 *
 * - 各関数のフォルダーの index は default export に加えて、フォルダー名と同じ名前で named export する
 * - 各名前空間の index は、関数のフォルダーの named export を引き継ぐ
 * - ルートの index は、各名前空間をフォルダー名と同じ名前で export する
 *
 * `export *` は default export を引き継がないため、
 * フォルダー名と同じ名前の export を書き忘れると、名前空間から黙って消える。
 */
const root = dirname(fileURLToPath(import.meta.url));

/**
 * フォルダーの中の、公開しているフォルダーの名前（`_` で始まるものを除く）
 */
function listFolders(path: string): string[] {
  return readdirSync(path).filter(
    (name) => !name.startsWith('_') && statSync(join(path, name)).isDirectory(),
  );
}

const namespaces = listFolders(root);

describe('exports', () => {
  // ルートの読み込みは全モジュールを読み込むため時間がかかる
  let rootModule: Record<string, Record<string, unknown>>;
  beforeAll(async () => {
    rootModule = await import('./index.ts');
  }, 60_000);

  it('公開している名前空間がある', () => {
    expect(namespaces.length).toBeGreaterThan(0);
  });

  describe.each(namespaces)('%s', (namespace) => {
    const functions = listFolders(join(root, namespace));

    it('ルートから名前空間として export されている', async () => {
      const module = await import(`./${namespace}/index.ts`);
      expect(rootModule[namespace]).toBeDefined();
      expect(Object.keys(rootModule[namespace] ?? {}).sort()).toEqual(
        Object.keys(module).sort(),
      );
    });

    it('関数がある', () => {
      expect(functions.length).toBeGreaterThan(0);
    });

    it.each(functions)(
      '%s はフォルダー名と同じ名前で default export と同じものを export し、名前空間から引き継がれている',
      async (name) => {
        const module = await import(`./${namespace}/${name}/index.ts`);
        expect(typeof module[name]).toBe('function');
        expect(module[name]).toBe(module.default);
        expect(rootModule[namespace]?.[name]).toBe(module[name]);
      },
    );
  });
});
