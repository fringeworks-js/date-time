import {
  ArrayType,
  type Comment,
  type DeclarationReflection,
  IntersectionType,
  IntrinsicType,
  LiteralType,
  OptionalType,
  PredicateType,
  type ProjectReflection,
  ReferenceType,
  ReflectionKind,
  RestType,
  type SomeType,
  TupleType,
  TypeOperatorType,
  type TypeParameterReflection,
  UnionType,
} from 'typedoc';
import type { DeclaredTypes } from './collectDeclaredTypes';

/**
 * 型引数の名前と、その制約（`U extends LargestUnit` の `LargestUnit`）
 */
export type TypeParameters = ReadonlyMap<string, SomeType | undefined>;

/**
 * 型のプロパティ
 */
export type TypeProperty = {
  name: string;
  type: SomeType | undefined;
  isOptional: boolean;
  comment: Comment | undefined;

  /**
   * `type` の中で使っている型引数
   */
  typeParameters: TypeParameters;
};

export type CreateTypeReaderOptions = {
  /**
   * 公開していない型の中身（`collectDeclaredTypes` の戻り値）
   */
  declaredTypes?: DeclaredTypes;

  /**
   * 型引数のある公開していない型を、何番目（0 から）の型引数に置き換えて見せるか。キーは型の名前
   */
  typeReplacements?: Readonly<Record<string, number>>;
};

/**
 * 型と、その中で使っている型引数
 */
type ScopedType = { type: SomeType; typeParameters: TypeParameters };

/**
 * TypeDoc で読んだ型を、読む人に見せる形にする関数を作る
 * @param project TypeDoc で読んだもの
 * @param options オプション
 */
export default function createTypeReader(
  project: ProjectReflection,
  { declaredTypes, typeReplacements = {} }: CreateTypeReaderOptions = {},
) {
  const replacements = new Map(Object.entries(typeReplacements));

  /**
   * 型を文字列にする
   * - 名前空間の中の型は、`DateRange.Bounded` のように名前空間を付ける
   * - 公開していない型は、置き換えるか、中身を開く
   * - 型引数は、制約の型にする
   * @throws {Error} 公開していない型が残る場合
   */
  const formatType = (
    type: SomeType | undefined,
    typeParameters: TypeParameters,
  ) => (type ? toDisplayType(type, typeParameters).toString() : 'unknown');

  /**
   * 型のすべてのプロパティを、ソースに書いた順に返す。プロパティで表せない型では `undefined` を返す
   */
  const getProperties = (
    type: SomeType | undefined,
    typeParameters: TypeParameters,
  ): TypeProperty[] | undefined => {
    if (!type) {
      return undefined;
    }
    const resolved = resolveType(type, typeParameters);
    const getResolvedProperties = (child: SomeType) =>
      getProperties(child, resolved.typeParameters);
    switch (resolved.type.type) {
      case 'reflection':
        return _createProperties(
          resolved.type.declaration,
          resolved.typeParameters,
        );
      case 'intersection': {
        const parts = resolved.type.types.map(getResolvedProperties);
        return parts.every((part) => part !== undefined)
          ? _intersectProperties(parts)
          : undefined;
      }
      case 'conditional': {
        const branches = _getBranches(resolved.type).map(getResolvedProperties);
        return branches.every((branch) => branch !== undefined)
          ? _combineBranches(branches)
          : undefined;
      }
      case 'reference': {
        const { name, reflection, typeArguments } = resolved.type;
        if (reflection) {
          return getMemberProperties(reflection as DeclarationReflection);
        }
        const [target, keys] = typeArguments ?? [];
        if (
          resolved.type.package !== 'typescript' ||
          (name !== 'Pick' && name !== 'Omit') ||
          !target ||
          !keys
        ) {
          return undefined;
        }
        const names = _getLiteralValues(keys);
        return getResolvedProperties(target)?.filter(
          (property) => names.includes(property.name) === (name === 'Pick'),
        );
      }
      default:
        return undefined;
    }
  };

  /**
   * 公開している型のすべてのプロパティを返す。プロパティで表せない型では `undefined` を返す
   */
  const getMemberProperties = (reflection: DeclarationReflection) => {
    if (
      !reflection.kindOf([ReflectionKind.TypeAlias, ReflectionKind.Interface])
    ) {
      return undefined;
    }
    const typeParameters = getTypeParameters(reflection.typeParameters);
    return reflection.type
      ? getProperties(reflection.type, typeParameters)
      : _createProperties(reflection, typeParameters);
  };

  /**
   * 置き換える型・公開していない型・型引数・`T['key']` を、表している型になるまでたどる
   */
  const resolveType = (
    type: SomeType,
    typeParameters: TypeParameters,
  ): ScopedType => {
    const next = _findNextType(type, typeParameters);
    return next
      ? resolveType(next.type, next.typeParameters)
      : { type, typeParameters };
  };

  const _findNextType = (
    type: SomeType,
    typeParameters: TypeParameters,
  ): ScopedType | undefined => {
    if (type.type === 'indexedAccess') {
      const [key] = _getLiteralValues(type.indexType);
      const property = getProperties(type.objectType, typeParameters)?.find(
        ({ name }) => name === key,
      );
      return property?.type && { ...property, type: property.type };
    }
    if (type.type !== 'reference') {
      return undefined;
    }
    if (type.refersToTypeParameter) {
      const constraint = typeParameters.get(type.name);
      // 制約の中で自分を使う型引数（`T extends Node<T>`）を、たどり続けないようにする
      const rest = new Map(typeParameters);
      rest.delete(type.name);
      return constraint && { type: constraint, typeParameters: rest };
    }
    if (type.reflection) {
      return undefined;
    }
    const index = replacements.get(type.name);
    const replacement =
      index === undefined ? undefined : type.typeArguments?.[index];
    if (replacement) {
      return { type: replacement, typeParameters };
    }
    const declaredType =
      type.symbolId && declaredTypes?.get(type.symbolId.getStableKey());
    return declaredType && { type: declaredType, typeParameters: new Map() };
  };

  /**
   * 見せる型を作る。元の型は変えない
   */
  const toDisplayType = (
    sourceType: SomeType,
    sourceParameters: TypeParameters,
  ): SomeType => {
    const { type, typeParameters } = resolveType(sourceType, sourceParameters);
    const toDisplay = (child: SomeType) => toDisplayType(child, typeParameters);
    switch (type.type) {
      case 'array':
        return new ArrayType(toDisplay(type.elementType));
      case 'intersection':
        return new IntersectionType(type.types.map(toDisplay));
      case 'optional':
        return new OptionalType(toDisplay(type.elementType));
      case 'predicate':
        return new PredicateType(
          type.name,
          type.asserts,
          type.targetType && toDisplay(type.targetType),
        );
      case 'reference':
        return toDisplayReference(type, typeParameters);
      case 'reflection':
        return createObjectType(type, typeParameters);
      case 'rest':
        return new RestType(toDisplay(type.elementType));
      case 'tuple':
        return new TupleType(type.elements.map(toDisplay));
      case 'typeOperator':
        return new TypeOperatorType(toDisplay(type.target), type.operator);
      case 'union':
        return new UnionType(type.types.map(toDisplay));
      default:
        return type;
    }
  };

  const toDisplayReference = (
    type: ReferenceType,
    typeParameters: TypeParameters,
  ): SomeType => {
    if (type.refersToTypeParameter) {
      return type;
    }
    const { reflection } = type;
    if (!reflection) {
      if (type.symbolId?.packageName === project.packageName) {
        throw new Error(
          `公開していない型が説明に残っています: ${type.name}（型を公開するか、docsConfig の typeReplacements に足す）`,
        );
      }
      if (getProperties(type, typeParameters)) {
        return createObjectType(type, typeParameters);
      }
    }
    const result = ReferenceType.createBrokenReference(
      reflection?.getFullName() ?? type.name,
      project,
      undefined,
    );
    // すべての型引数に既定値がある型は、型引数を書かずに見せる（`Duration.Parts<U>` は `Duration.Parts`）
    const parameters = (reflection as DeclarationReflection | undefined)
      ?.typeParameters;
    if (!parameters?.every((parameter) => parameter.default)) {
      result.typeArguments = type.typeArguments?.map((child) =>
        toDisplayType(child, typeParameters),
      );
    }
    return result;
  };

  /**
   * プロパティを `{ name?: type }` の形で見せる型を作る。プロパティで表せない型はそのまま返す
   */
  const createObjectType = (type: SomeType, typeParameters: TypeParameters) => {
    const properties = getProperties(type, typeParameters);
    if (!properties) {
      return type;
    }
    const fields = properties.map(
      (property) =>
        `${property.name}${property.isOptional ? '?' : ''}: ${formatType(property.type, property.typeParameters)}`,
    );
    // ほかの型と組み合わせても ( ) で囲まれないように、文字列をそのまま出す IntrinsicType を使う
    return new IntrinsicType(fields.length ? `{ ${fields.join('; ')} }` : '{}');
  };

  return { formatType, getProperties, getMemberProperties };
}

/**
 * 型引数の名前と制約の対応を作る
 */
export function getTypeParameters(
  typeParameters: readonly TypeParameterReflection[] = [],
): TypeParameters {
  return new Map(typeParameters.map(({ name, type }) => [name, type]));
}

/**
 * `{ ... }` に直接書いたプロパティを返す。呼び出しや添字の型（`() => void`・`[key: string]`）を含むときは `undefined` を返す
 */
function _createProperties(
  reflection: DeclarationReflection,
  typeParameters: TypeParameters,
): TypeProperty[] | undefined {
  return reflection.signatures || reflection.indexSignatures
    ? undefined
    : (reflection.children ?? []).map(({ name, type, flags, comment }) => ({
        name,
        type,
        isOptional: flags.isOptional,
        comment,
        typeParameters,
      }));
}

/**
 * `A & B` のプロパティを作る。同じ名前のものは、後の型を使い、説明が無ければ前の説明を使う
 */
function _intersectProperties(parts: readonly TypeProperty[][]) {
  const result = new Map<string, TypeProperty>();
  for (const property of parts.flat()) {
    const previous = result.get(property.name);
    result.set(property.name, {
      ...property,
      isOptional: property.isOptional && (previous?.isOptional ?? true),
      comment: property.comment ?? previous?.comment,
    });
  }
  return [...result.values()];
}

/**
 * 場合分けの型の、それぞれの場合のプロパティを1つにまとめる。無い場合があるものは、省略できるものとして扱う
 *
 * いちばん多い場合の並びを元にし、そこに無いものは、次に続くプロパティの前に入れる
 */
function _combineBranches(branches: readonly TypeProperty[][]) {
  const [longest = []] = [...branches].sort((a, b) => b.length - a.length);
  const result = [...longest];
  const findIndex = (name: string) =>
    result.findIndex((property) => property.name === name);
  for (const branch of branches) {
    for (const [index, property] of branch.entries()) {
      if (findIndex(property.name) < 0) {
        const next = branch
          .slice(index + 1)
          .map(({ name }) => findIndex(name))
          .find((position) => position >= 0);
        result.splice(next ?? result.length, 0, property);
      }
    }
  }
  return result.map((property) => ({
    ...property,
    isOptional: !branches.every((branch) =>
      branch.some(
        ({ name, isOptional }) => name === property.name && !isOptional,
      ),
    ),
  }));
}

/**
 * 場合分けの型の、それぞれの場合の型を返す
 */
function _getBranches(type: SomeType): SomeType[] {
  return type.type === 'conditional'
    ? [..._getBranches(type.trueType), ..._getBranches(type.falseType)]
    : [type];
}

/**
 * `'a' | 'b'` の値を返す
 */
function _getLiteralValues(type: SomeType) {
  const types = type.type === 'union' ? type.types : [type];
  return types.flatMap((item) =>
    item instanceof LiteralType ? [item.value] : [],
  );
}
