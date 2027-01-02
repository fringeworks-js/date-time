import type { Docs, DocsFunction } from './types';

/**
 * 名前空間の見出し（「#### `CalendarDate`」）
 */
const NAMESPACE_HEADING = /^#{2,6} `(\w+)`$/;

/**
 * README の関数の一覧の表を、公開用の JSON の説明で置き換える
 * 置き換えるのは、名前空間の見出しのあとの最初の表の行だけ。見出し・紹介文・例は変えない
 * @param readme README の内容
 * @param docs 公開用の JSON の中身。説明は概要（1行目）だけを使う
 * @throws {Error} 表の無い名前空間がある場合や、説明の無い関数がある場合
 */
export default function replaceApiTables(readme: string, docs: Docs) {
  const namespaces = new Map(
    docs.namespaces.map(({ name, functions }) => [name, functions]),
  );
  const result: string[] = [];
  let namespace = '';
  let isReplacing = false;
  for (const line of readme.split('\n')) {
    if (isReplacing && line.startsWith('|')) {
      continue;
    }
    isReplacing = false;
    result.push(line);
    if (line.startsWith('#')) {
      namespace = NAMESPACE_HEADING.exec(line)?.[1] ?? '';
    }
    const functions = namespaces.get(namespace);
    if (functions && line.startsWith('| --- ')) {
      result.push(...functions.map((item) => _createRow(namespace, item)));
      namespaces.delete(namespace);
      isReplacing = true;
    }
  }
  if (namespaces.size) {
    throw new Error(
      `README に関数の一覧の表がありません: ${[...namespaces.keys()].join(', ')}`,
    );
  }
  return result.join('\n');
}

function _createRow(
  namespace: string,
  { name, params, description }: DocsFunction,
) {
  if (!description) {
    throw new Error(`説明がありません: ${namespace}.${name}`);
  }
  const args = params.map((param) => param.name + (param.optional ? '?' : ''));
  const summary = description.split('\n')[0]!.replaceAll('|', '\\|');
  return `| \`${name}(${args.join(', ')})\` | ${summary} |`;
}
