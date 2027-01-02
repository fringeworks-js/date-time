import fs from 'fs';
import path from 'path';
import {
  type ProjectReflection,
  type Reflection,
  ReflectionKind,
} from 'typedoc';
import ts from 'typescript';
import normalizeText from './normalizeText';
import type { DocText } from './types';

/**
 * 説明の文章を、名前を付けて集める
 * @param project TypeDoc で読んだもの
 */
export default function collectTexts(project: ProjectReflection): DocText[] {
  const texts = new Map<string, DocText>();
  const add = (baseKey: string, text: string, setText?: DocText['setText']) => {
    if (!text) {
      return;
    }
    // 同じ名前で説明が違うもの（引数の型ごとの呼び出し方など）は、番号を付けて分ける
    let key = baseKey;
    for (let i = 2; texts.has(key) && texts.get(key)!.text !== text; i++) {
      key = `${baseKey}#${i}`;
    }
    const setPrevious = texts.get(key)?.setText;
    texts.set(key, {
      key,
      text,
      setText:
        setText &&
        ((value) => {
          setPrevious?.(value);
          setText(value);
        }),
    });
  };

  for (const reflection of project.getReflectionsByKind(ReflectionKind.All)) {
    const { comment } = reflection;
    if (!comment) {
      continue;
    }
    const key = _createKey(reflection);
    add(key, _joinParts(comment.summary), (text) => {
      comment.summary = [{ kind: 'text', text }];
    });
    for (const tag of comment.blockTags) {
      add(key + tag.tag, _joinParts(tag.content), (text) => {
        tag.content = [{ kind: 'text', text }];
      });
    }
  }

  // export していない型のプロパティも、エディターには説明が出るので集める
  const collected = new Set([...texts.values()].map(({ text }) => text));
  for (const { key, text } of _collectDeclaredTexts('src')) {
    if (!collected.has(text)) {
      add(key, text);
    }
  }
  return [...texts.values()];
}

/**
 * 説明の部品をつなげる
 */
function _joinParts(parts: readonly { text: string }[]) {
  return normalizeText(parts.map(({ text }) => text).join(''));
}

/**
 * 親をたどって名前を作る
 * 呼び出し方（関数と同じ名前）と、名前の無い型は飛ばす
 */
function _createKey(reflection: Reflection) {
  const names: string[] = [];
  for (
    let current: Reflection | undefined = reflection;
    current && !current.isProject();
    current = current.parent
  ) {
    if (!current.isSignature() && current.name !== '__type') {
      names.unshift(current.name);
    }
  }
  return names.join('.');
}

/**
 * ソースの型の宣言から、型とプロパティの説明を集める（`_internal` とテストを除く）
 * @param dir ソースのディレクトリ
 */
function _collectDeclaredTexts(dir: string) {
  const texts: { key: string; text: string }[] = [];
  const files = fs
    .readdirSync(dir, { recursive: true, encoding: 'utf8' })
    .map((file) => file.replaceAll('\\', '/'))
    .filter(
      (file) =>
        file.endsWith('.ts') &&
        !/\.test(-d)?\.ts$/.test(file) &&
        !file.startsWith('_internal/'),
    );
  for (const file of files) {
    const source = ts.createSourceFile(
      file,
      fs.readFileSync(path.join(dir, file), 'utf8'),
      ts.ScriptTarget.Latest,
      true,
    );
    const visit = (node: ts.Node, names: readonly string[]) => {
      let currentNames = names;
      if (
        ts.isTypeAliasDeclaration(node) ||
        ts.isInterfaceDeclaration(node) ||
        ts.isPropertySignature(node)
      ) {
        currentNames = [...names, node.name.getText()];
        const comment = ts.getJSDocCommentsAndTags(node).find(ts.isJSDoc);
        const text = normalizeText(
          ts.getTextOfJSDocComment(comment?.comment) ?? '',
        );
        if (text) {
          texts.push({
            key: `${file.replace(/\.ts$/, '')}:${currentNames.join('.')}`,
            text,
          });
        }
      }
      if (!ts.isFunctionDeclaration(node)) {
        ts.forEachChild(node, (child) => {
          visit(child, currentNames);
        });
      }
    };
    visit(source, []);
  }
  return texts;
}
