import {
  type Comment,
  type DeclarationReflection,
  type ParameterReflection,
  type ProjectReflection,
  ReferenceType,
  ReflectionKind,
  type SignatureReflection,
  type SomeType,
} from 'typedoc';
import normalizeText from './normalizeText';
import type {
  Docs,
  DocsField,
  DocsFunction,
  DocsSignature,
  DocsType,
  Language,
} from './types';

/**
 * 公開用の JSON の中身を作る
 * 型の参照の名前を書き換えるので、サイトを作ったあとに呼ぶ
 * @param project TypeDoc で読んだもの。英語版では、先に英訳を当てはめておく
 * @param language 説明の言語
 * @param version パッケージのバージョン
 */
export default function createDocs(
  project: ProjectReflection,
  language: Language,
  version: string,
): Docs {
  const namespaces = project.getChildrenByKind(ReflectionKind.Namespace);
  const names = new Set(namespaces.map(({ name }) => name));
  return {
    version,
    language,
    namespaces: namespaces.map((namespace) => ({
      name: namespace.name,
      functions: namespace
        .getChildrenByKind(ReflectionKind.Function)
        .map(_createFunction),
      types: _createTypes(namespace.children),
    })),
    // 名前空間と同じ名前の型は、名前空間の中の型の別名なので除く
    types: _createTypes(project.children).filter(
      ({ name }) => !names.has(name),
    ),
  };
}

function _createFunction(reflection: DeclarationReflection): DocsFunction {
  const [first, ...overloads] = (reflection.signatures ?? []).map(
    _createSignature,
  );
  return {
    name: reflection.name,
    ...first!,
    ...(overloads.length && { overloads }),
  };
}

function _createSignature(signature: SignatureReflection): DocsSignature {
  const params = signature.parameters ?? [];
  const throws = signature.comment?.getTags('@throws').map((tag) => ({
    ...(tag.typeAnnotation && {
      type: tag.typeAnnotation.replace(/^\{|\}$/g, ''),
    }),
    description: _joinParts(tag.content),
  }));
  return {
    signature: `${signature.name}(${params.map(({ name }) => name).join(', ')})`,
    ..._createDescription(signature.comment),
    params: params.map(_createField),
    returns: {
      type: _formatType(signature.type),
      ..._describe(signature.comment?.getTag('@returns')?.content),
    },
    ...(throws?.length && { throws }),
  };
}

function _createTypes(
  children: readonly DeclarationReflection[] = [],
): DocsType[] {
  return children
    .filter((child) =>
      child.kindOf([ReflectionKind.TypeAlias, ReflectionKind.Interface]),
    )
    .map((child) => {
      const properties = child.children ?? _findProperties(child.type);
      return {
        name: child.name,
        ...(child.type && { type: _formatType(child.type) }),
        ..._createDescription(child.comment),
        ...(properties.length && { properties: properties.map(_createField) }),
      };
    });
}

/**
 * 型に直接書いたプロパティを集める（`A & { ... }` の `{ ... }` を含む）
 */
function _findProperties(type: SomeType | undefined): DeclarationReflection[] {
  if (type?.type === 'reflection') {
    return type.declaration.children ?? [];
  }
  return type?.type === 'intersection'
    ? type.types.flatMap(_findProperties)
    : [];
}

function _createField(
  field: DeclarationReflection | ParameterReflection,
): DocsField {
  return {
    name: field.name,
    type: _formatType(field.type),
    ...((field.flags.isOptional || field.defaultValue !== undefined) && {
      optional: true as const,
    }),
    ..._describe(field.comment?.summary),
  };
}

function _createDescription(comment: Comment | undefined) {
  const deprecated = comment?.getTag('@deprecated');
  return {
    ..._describe(comment?.summary),
    ...(deprecated && { deprecated: _joinParts(deprecated.content) }),
  };
}

function _describe(parts: readonly { text: string }[] = []) {
  const description = _joinParts(parts);
  return description ? { description } : {};
}

function _joinParts(parts: readonly { text: string }[]) {
  return normalizeText(parts.map(({ text }) => text).join(''));
}

/**
 * 型を文字列にする。名前空間の中の型は、`DateRange.Bounded` のように名前空間を付ける
 */
function _formatType(type: SomeType | undefined) {
  if (!type) {
    return 'unknown';
  }
  _qualifyReferences(type, new Set());
  return type.toString();
}

/**
 * 型の中の、ほかの型への参照の名前に、名前空間を付ける
 */
function _qualifyReferences(value: unknown, visited: Set<unknown>) {
  if (typeof value !== 'object' || value === null || visited.has(value)) {
    return;
  }
  visited.add(value);
  if (value instanceof ReferenceType) {
    const { reflection } = value;
    if (
      reflection?.kindOf([ReflectionKind.TypeAlias, ReflectionKind.Interface])
    ) {
      value.name = reflection.getFullName();
      // TypeDoc は参照先があると、その短い名前を出す。参照先を隠して、付けた名前を出す
      Object.defineProperty(value, 'reflection', { value: undefined });
    }
    value.typeArguments?.forEach((type) => {
      _qualifyReferences(type, visited);
    });
    return;
  }
  for (const [key, child] of Object.entries(value)) {
    // 親や全体へはたどらない
    if (key !== 'parent' && key !== 'project') {
      _qualifyReferences(child, visited);
    }
  }
}
