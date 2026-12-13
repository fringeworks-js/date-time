import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * README（英語・日本語）の API の表が、公開している関数・型と食い違っていないかを検査する
 *
 * - 名前空間ごとの表（`#### \`CalendarDate\``）の関数が、名前空間が export する関数と同じで、引数の名前も同じ
 * - 名前空間ごとの型の表が、名前空間の `types.ts`・関数のフォルダーの `types.ts` の型と同じ
 * - 共通のオプションの型の表が、ルートの `types.ts` の型と同じ
 *
 * 説明の文は手で書くので、名前だけを比べる。関数や型を足したら、2つの README の表にも足す
 */
const srcDir = dirname(fileURLToPath(import.meta.url));
const packageDir = dirname(srcDir);

/**
 * README の API の表から読んだ、名前空間の関数と型
 */
type NamespaceTables = {
  /**
   * 関数の名前と、引数の名前（`?` を除く）
   */
  functions: Map<string, string[]>;

  /**
   * 関数の名前と、省略できる引数（`?` を付けたもの）
   */
  optionalArguments: Map<string, Set<string>>;
  types: Set<string>;
};

/**
 * README の API の表
 */
type ApiTables = {
  /**
   * 共通のオプションの型（ルートから export する型）
   */
  rootTypes: Set<string>;
  namespaces: Map<string, NamespaceTables>;
};

/**
 * README の `## API` の節を読み、表の1列目から関数と型の名前を取り出す
 * @param file README のファイル名
 */
function readApiTables(file: string): ApiTables {
  const lines = readFileSync(join(packageDir, file), 'utf8').split(/\r?\n/);
  const start = lines.indexOf('## API');
  const end = lines.findIndex(
    (line, index) => index > start && line.startsWith('## '),
  );
  const tables: ApiTables = { rootTypes: new Set(), namespaces: new Map() };
  let current: NamespaceTables | undefined;
  for (const line of lines.slice(start + 1, end)) {
    const heading = /^#### `(\w+)`$/.exec(line);
    if (heading) {
      current = {
        functions: new Map(),
        optionalArguments: new Map(),
        types: new Set(),
      };
      tables.namespaces.set(heading[1]!, current);
      continue;
    }
    const cell = /^\| (`.+?) \|/.exec(line)?.[1];
    if (cell === undefined) {
      continue;
    }
    const call = /^`(\w+)\((.*)\)`$/.exec(cell);
    if (call && current) {
      const args = call[2] ? call[2].split(', ') : [];
      current.functions.set(
        call[1]!,
        args.map((arg) => arg.replace(/^\.\.\./, '').replace(/\?$/, '')),
      );
      current.optionalArguments.set(
        call[1]!,
        new Set(
          args
            .filter((arg) => arg.endsWith('?'))
            .map((arg) => arg.slice(0, -1)),
        ),
      );
      continue;
    }
    // 型の行。1つのセルに複数の型を書くことがある（`RoundOptions`, `RoundingMode`）
    for (const [, name] of cell.matchAll(/`(?:\w+\.)?(\w+)`/g)) {
      (current ? current.types : tables.rootTypes).add(name!);
    }
  }
  return tables;
}

/**
 * 関数の引数の名前と、既定値があるか
 * ソースを変換したあとの関数の文字列から読む（変換で引数の名前と既定値は変わらない）
 * @param fn 関数
 */
function readParameters(fn: (...args: never[]) => unknown) {
  const source = fn.toString();
  const open = source.indexOf('(');
  let depth = 0;
  let close = open;
  for (let index = open; index < source.length; index += 1) {
    const char = source[index];
    if (char === '(' || char === '{' || char === '[') {
      depth += 1;
    } else if (char === ')' || char === '}' || char === ']') {
      depth -= 1;
      if (depth === 0) {
        close = index;
        break;
      }
    }
  }
  const parameters: { name: string; hasDefault: boolean }[] = [];
  let part = '';
  depth = 0;
  for (const char of source.slice(open + 1, close) + ',') {
    if (char === '(' || char === '{' || char === '[') {
      depth += 1;
    } else if (char === ')' || char === '}' || char === ']') {
      depth -= 1;
    }
    if (char === ',' && depth === 0) {
      if (part.trim()) {
        const [name = '', defaultValue] = part.split('=');
        parameters.push({
          name: name.trim().replace(/^\.\.\./, ''),
          hasDefault: defaultValue !== undefined,
        });
      }
      part = '';
    } else {
      part += char;
    }
  }
  return parameters;
}

/**
 * ファイルが export する型の名前（`export type X`）
 * @param file ファイルのパス
 */
function readExportedTypes(file: string): string[] {
  return [...readFileSync(file, 'utf8').matchAll(/^export type (\w+)/gm)].map(
    ([, name]) => name!,
  );
}

/**
 * 名前空間が export する型の名前（名前空間と関数のフォルダーの `types.ts`）
 * @param namespace 名前空間の名前
 */
function readNamespaceTypes(namespace: string): string[] {
  const dir = join(srcDir, namespace);
  const files = [join(dir, 'types.ts')];
  for (const name of readdirSync(dir)) {
    const typesFile = join(dir, name, 'types.ts');
    if (statSync(join(dir, name)).isDirectory() && existsFile(typesFile)) {
      files.push(typesFile);
    }
  }
  return files.flatMap(readExportedTypes);
}

/**
 * ファイルがあるか
 */
function existsFile(file: string): boolean {
  try {
    return statSync(file).isFile();
  } catch {
    return false;
  }
}

const sorted = (values: Iterable<string>) => [...values].sort();

describe.each(['README.md', 'README.ja.md'])('%s の API の表', (file) => {
  const tables = readApiTables(file);

  // ルートの読み込みは全モジュールを読み込むため時間がかかる
  let rootModule: Record<string, Record<string, unknown>>;
  beforeAll(async () => {
    rootModule = await import('./index.ts');
  }, 60_000);

  it('名前空間の節が、公開している名前空間と同じ', () => {
    const namespaces = Object.keys(rootModule).filter(
      (name) => typeof rootModule[name] === 'object',
    );
    expect(sorted(tables.namespaces.keys())).toEqual(sorted(namespaces));
  });

  it('共通のオプションの型が、ルートの types.ts の型と同じ', () => {
    expect(sorted(tables.rootTypes)).toEqual(
      sorted(readExportedTypes(join(srcDir, 'types.ts'))),
    );
  });

  it('名前空間ごとの関数・引数・型が、ソースと同じ', () => {
    for (const [namespace, table] of tables.namespaces) {
      const module = rootModule[namespace] ?? {};
      const functions = Object.entries(module).filter(
        (entry): entry is [string, (...args: never[]) => unknown] =>
          typeof entry[1] === 'function',
      );
      expect(sorted(table.functions.keys()), namespace).toEqual(
        sorted(functions.map(([name]) => name)),
      );
      for (const [name, fn] of functions) {
        const parameters = readParameters(fn);
        const label = `${namespace}.${name}`;
        expect(table.functions.get(name), label).toEqual(
          parameters.map((parameter) => parameter.name),
        );
        // 既定値のある引数は、README でも省略できる（`?`）と書く
        const optional = table.optionalArguments.get(name) ?? new Set();
        for (const parameter of parameters) {
          if (parameter.hasDefault) {
            expect(
              optional.has(parameter.name),
              `${label}: ${parameter.name}`,
            ).toBe(true);
          }
        }
      }
      expect(sorted(table.types), namespace).toEqual(
        sorted(readNamespaceTypes(namespace)),
      );
    }
  });
});
