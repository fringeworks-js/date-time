import normalizeText from './normalizeText';

/**
 * JSDoc のコメント
 */
const COMMENT = /^([ \t]*)\/\*\*([\s\S]*?)\*\//gm;

/**
 * タグの行の、説明より前の部分（`@param name `・`@throws {RangeError} `・`@returns `）
 */
const TAG_HEAD = /^@(?:param\s+\S+|throws(?:\s+\{[^}]*\})?|\w+)\s*/;

/**
 * 型の宣言ファイルの、JSDoc の説明を英訳に置き換える。コメントのほかは変えない
 * @param source 型の宣言ファイルの内容
 * @param dictionary 日本語から英訳を引く表
 * @param onMissing 英訳が無い説明を知らせる。その説明は日本語のまま残す
 */
export function translateComments(
  source: string,
  dictionary: ReadonlyMap<string, string>,
  onMissing: (text: string) => void,
) {
  return source.replace(COMMENT, (_, indent: string, body: string) => {
    const sections: string[][] = [[]];
    for (const rawLine of body.split(/\r?\n/)) {
      const line = rawLine.replace(/^\s*\* ?/, '').trim();
      if (line.startsWith('@')) {
        sections.push([]);
      }
      sections[sections.length - 1]!.push(line);
    }
    const translated = sections.flatMap((section) => {
      const content = normalizeText(section.join('\n'));
      const head = TAG_HEAD.exec(content)?.[0] ?? '';
      const text = content.slice(head.length);
      if (!text) {
        return head ? [head.trim()] : [];
      }
      const en = dictionary.get(text);
      if (en === undefined) {
        onMissing(text);
      }
      return (head + (en ?? text)).split('\n');
    });
    return [
      `${indent}/**`,
      ...translated.map((line) => `${indent} * ${line}`.trimEnd()),
      `${indent} */`,
    ].join('\n');
  });
}

/**
 * JSDoc のコメントを除く
 * @param source 型の宣言ファイルの内容
 */
export function removeComments(source: string) {
  return source.replace(/^[ \t]*\/\*\*[\s\S]*?\*\/[ \t]*\r?\n/gm, '');
}
