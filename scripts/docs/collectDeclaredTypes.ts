import {
  type Application,
  type Context,
  Converter,
  type SomeType,
} from 'typedoc';
import ts from 'typescript';

/**
 * 公開していない型の中身。キーは、型への参照の `symbolId` の `getStableKey()`
 */
export type DeclaredTypes = ReadonlyMap<string, SomeType>;

/**
 * TypeDoc がソースを読むときに、ソースに書いた型をそのまま残す。`convert` の前に呼ぶ
 * - 引数と戻り値の型を、ソースに書いた名前にする。TypeDoc は `type Duration = number` のような別名を `number` にしてしまうため
 * - 公開していない型の中身を集める。TypeDoc は、公開していない型を名前だけで表すため
 * @param app TypeDoc のアプリケーション
 * @returns 公開していない型の中身。`convert` のときに入る
 */
export default function collectDeclaredTypes(app: Application): DeclaredTypes {
  const types = new Map<string, SomeType>();
  const add = (context: Context, node: ts.TypeAliasDeclaration) => {
    const symbol = context.getSymbolAtLocation(node.name);
    if (symbol) {
      types.set(
        context.createSymbolId(symbol, node).getStableKey(),
        app.converter.convertType(context, node.type),
      );
    }
  };

  app.converter.on(
    Converter.EVENT_CREATE_SIGNATURE,
    (context, signature, declaration) => {
      if (
        !declaration ||
        ts.isJSDocSignature(declaration) ||
        !signature.isSignature()
      ) {
        return;
      }
      const signatureContext = context.withScope(signature);
      // 型を絞り込む戻り値（`value is X`）は、TypeDoc が正しく読むので変えない
      if (declaration.type && !ts.isTypePredicateNode(declaration.type)) {
        signature.type = app.converter.convertType(
          signatureContext,
          declaration.type,
        );
      }
      signature.parameters?.forEach((parameter, index) => {
        const node = declaration.parameters[index]?.type;
        if (node) {
          parameter.type = app.converter.convertType(signatureContext, node);
        }
      });
    },
  );

  const programs = new Set<ts.Program>();
  app.converter.on(
    Converter.EVENT_CREATE_DECLARATION,
    (context, reflection) => {
      const { program } = context;
      if (!programs.has(program)) {
        programs.add(program);
        for (const node of _getPlainAliases(program)) {
          add(context.withScope(context.project), node);
        }
      }

      // 場合分けの型（`U extends 'year' ? YearParts : ...`）が使う、同じファイルの型。
      // 説明が英訳の対象になるように、場合分けの型の中にあるものとして読む
      const declaration = context
        .getSymbolFromReflection(reflection)
        ?.declarations?.find(ts.isTypeAliasDeclaration);
      if (declaration && ts.isConditionalTypeNode(declaration.type)) {
        for (const node of declaration.getSourceFile().statements) {
          if (
            ts.isTypeAliasDeclaration(node) &&
            !node.typeParameters &&
            !_isExported(node)
          ) {
            add(context.withScope(reflection), node);
          }
        }
      }
    },
  );
  return types;
}

/**
 * ほかの型の名前だけで書いた、型引数の無い型（`type A = B | C`）を集める
 *
 * `{ ... }` を含むものは除く。読むと、プロパティの説明が英訳の対象に加わるため
 */
function _getPlainAliases(program: ts.Program) {
  return program
    .getSourceFiles()
    .filter(
      (file) =>
        !file.isDeclarationFile &&
        !program.isSourceFileFromExternalLibrary(file),
    )
    .flatMap((file) => [...file.statements])
    .filter(ts.isTypeAliasDeclaration)
    .filter((node) => !node.typeParameters && !_hasTypeLiteral(node.type));
}

function _hasTypeLiteral(node: ts.Node): boolean {
  return (
    ts.isTypeLiteralNode(node) ||
    ts.isMappedTypeNode(node) ||
    ts.forEachChild(node, _hasTypeLiteral) === true
  );
}

function _isExported(node: ts.TypeAliasDeclaration) {
  return !!node.modifiers?.some(
    ({ kind }) => kind === ts.SyntaxKind.ExportKeyword,
  );
}
