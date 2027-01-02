import {
  type Comment,
  type DeclarationReflection,
  type ParameterReflection,
  type ProjectReflection,
  ReflectionKind,
  type SignatureReflection,
} from 'typedoc';
import createTypeReader, {
  type CreateTypeReaderOptions,
  getTypeParameters,
  type TypeProperty,
} from './createTypeReader';
import type {
  Docs,
  DocsField,
  DocsFunction,
  DocsMembers,
  DocsSignature,
  DocsType,
  Language,
} from './docsTypes';
import normalizeText from './normalizeText';

export type CreateDocsOptions = CreateTypeReaderOptions;

/**
 * オプションの引数の名前
 */
const OPTIONS_PARAMETER = /^options$|Options$/;

/**
 * 公開用の JSON の中身を作る
 * @param project TypeDoc で読んだもの。英語版では、先に英訳を当てはめておく
 * @param language 説明の言語
 * @param version パッケージのバージョン
 * @param options オプション
 * @throws {Error} 公開していない型が説明に残る場合
 */
export default function createDocs(
  project: ProjectReflection,
  language: Language,
  version: string,
  options?: CreateDocsOptions,
): Docs {
  const { formatType, getProperties, getMemberProperties } = createTypeReader(
    project,
    options,
  );

  const createMembers = (
    parent: DeclarationReflection | ProjectReflection,
  ): DocsMembers => ({
    functions: _sortByName(
      parent.getChildrenByKind(ReflectionKind.Function),
    ).map(createFunction),
    types: _sortByName(
      parent.getChildrenByKind(
        ReflectionKind.TypeAlias | ReflectionKind.Interface,
      ),
    ).map(createType),
  });

  const createFunction = (reflection: DeclarationReflection): DocsFunction => {
    const [first, ...overloads] = (reflection.signatures ?? []).map(
      createSignature,
    );
    return {
      name: reflection.name,
      ...first!,
      ...(overloads.length && { overloads }),
    };
  };

  const createSignature = (signature: SignatureReflection): DocsSignature => {
    const typeParameters = getTypeParameters(signature.typeParameters);
    const params = (signature.parameters ?? []).map((parameter): DocsField => {
      const properties = OPTIONS_PARAMETER.test(parameter.name)
        ? getProperties(parameter.type, typeParameters)
        : undefined;
      return {
        ...createField({
          name: parameter.name,
          type: parameter.type,
          isOptional: _isOptionalParameter(parameter),
          comment: parameter.comment,
          typeParameters,
        }),
        ...(properties && { properties: properties.map(createField) }),
      };
    });
    const names = params.map(
      ({ name, optional }) => name + (optional ? '?' : ''),
    );
    const throws = signature.comment?.getTags('@throws').map((tag) => ({
      ...(tag.typeAnnotation && {
        type: tag.typeAnnotation.replace(/^\{|\}$/g, ''),
      }),
      description: _joinParts(tag.content),
    }));
    return {
      signature: `${signature.name}(${names.join(', ')})`,
      ..._createDescription(signature.comment),
      params,
      returns: {
        type: formatType(signature.type, typeParameters),
        ..._describe(signature.comment?.getTag('@returns')?.content),
      },
      ...(throws?.length && { throws }),
    };
  };

  const createType = (reflection: DeclarationReflection): DocsType => {
    const properties = getMemberProperties(reflection);
    return {
      name: reflection.name,
      ...(!properties?.length && {
        type: formatType(
          reflection.type,
          getTypeParameters(reflection.typeParameters),
        ),
      }),
      ..._createDescription(reflection.comment),
      ...(properties?.length && { properties: properties.map(createField) }),
    };
  };

  const createField = (property: TypeProperty): DocsField => ({
    name: property.name,
    type: formatType(property.type, property.typeParameters),
    ...(property.isOptional && { optional: true as const }),
    ..._describe(property.comment?.summary),
  });

  const namespaces = _sortByName(
    project.getChildrenByKind(ReflectionKind.Namespace),
  );
  const names = new Set(namespaces.map(({ name }) => name));
  const { functions, types } = createMembers(project);
  return {
    version,
    language,
    functions,
    // 名前空間と同じ名前の型は、名前空間の中の型の別名なので除く
    types: types.filter(({ name }) => !names.has(name)),
    namespaces: namespaces.map((namespace) => ({
      name: namespace.name,
      ...createMembers(namespace),
    })),
  };
}

function _sortByName<T extends { name: string }>(items: readonly T[]) {
  return [...items].sort((a, b) => a.name.localeCompare(b.name, 'en'));
}

function _isOptionalParameter({ flags, defaultValue }: ParameterReflection) {
  return flags.isOptional || defaultValue !== undefined;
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
