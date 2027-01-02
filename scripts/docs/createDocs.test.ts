import createDocs from './createDocs';
import createProject from './createProject';
import type { Docs, DocsMembers } from './docsTypes';

/**
 * TypeDoc でソースを読むのに時間がかかるので、既定（5秒）より長くする
 */
const TIMEOUT = 60_000;

const read = async (fixture: string) => {
  const { project, declaredTypes } = await createProject('ja', {
    entryPoint: `scripts/docs/fixtures/${fixture}/index.ts`,
    tsconfig: 'scripts/docs/fixtures/tsconfig.json',
  });
  return createDocs(project, 'ja', '1.2.3', {
    declaredTypes,
    typeReplacements: { Brand: 0, NoExtraKeys: 1 },
  });
};

const findFunction = (members: DocsMembers, name: string) =>
  members.functions.find((item) => item.name === name)!;

const findType = (members: DocsMembers, name: string) =>
  members.types.find((item) => item.name === name)!;

describe('名前空間のあるパッケージ', () => {
  let docs: Docs;
  let day: DocsMembers;

  beforeAll(async () => {
    docs = await read('namespaces');
    day = docs.namespaces[0]!;
  }, TIMEOUT);

  it('名前空間の中と外を分け、名前空間と同じ名前の型は外に入れない', () => {
    expect(docs.version).toBe('1.2.3');
    expect(docs.language).toBe('ja');
    expect(docs.functions).toEqual([]);
    expect(docs.types.map(({ name }) => name)).toEqual([
      'RangeOptions',
      'RoundOptions',
    ]);
    expect(docs.namespaces.map(({ name }) => name)).toEqual(['Day']);
    expect(day.functions.map(({ name }) => name)).toEqual([
      'add',
      'between',
      'contains',
      'isDay',
      'list',
      'range',
      'toParts',
    ]);
  });

  it('引数・戻り値・例外と、2つ目からの呼び出し方を入れる', () => {
    const params = (type: string) => [
      { name: 'start', type, description: '開始' },
      { name: 'end', type, description: '終了' },
    ];
    const common = {
      signature: 'between(start, end)',
      description: '差\n\n詳細',
      returns: { type: 'Day.Length', description: '長さ' },
      throws: [{ type: 'RangeError', description: '範囲の外の場合' }],
    };
    expect(findFunction(day, 'between')).toEqual({
      name: 'between',
      ...common,
      params: params('Day.Day'),
      // 実装の JSDoc は1つ目の呼び出し方に付くので、2つ目には説明が無い
      overloads: [
        expect.objectContaining({
          signature: common.signature,
          params: [
            expect.objectContaining({ type: 'Date' }),
            expect.objectContaining({ type: 'Date' }),
          ],
          returns: expect.objectContaining({ type: 'Day.Length' }) as unknown,
        }),
      ],
    });
  });

  it('省略できる引数に ? を付ける', () => {
    expect(findFunction(day, 'contains').signature).toBe(
      'contains(values, day?)',
    );
    expect(findFunction(day, 'range').signature).toBe('range(options?)');
  });

  it.each([
    ['add', 'length', 'Day.LengthLike'],
    ['contains', 'values', 'readonly (Day.Day | string)[]'],
    ['range', 'options', '{ start?: number }'],
    ['toParts', 'length', 'Day.Length'],
    ['toParts', 'options', 'Day.PartsOptions'],
  ])('%s の %s の型は %s', (name, param, type) => {
    const { params } = findFunction(day, name);
    expect(params.find((item) => item.name === param)?.type).toBe(type);
  });

  it.each([
    ['add', 'Day.Day'],
    ['isDay', 'value is Day.Day'],
    ['list', '(Day.Day | null)[][]'],
    ['range', '[Day.Day, Day.Day]'],
    ['toParts', 'Day.Parts'],
  ])('%s の戻り値の型は %s', (name, type) => {
    expect(findFunction(day, name).returns.type).toBe(type);
  });

  it('公開していない型で作った型は、元の型で見せる', () => {
    expect(findType(day, 'Day')).toEqual({
      name: 'Day',
      type: 'string',
      description: '日',
    });
  });

  it('合成した型のプロパティを、ソースに書いた順にすべて入れる', () => {
    const properties = [
      {
        name: 'increment',
        type: 'number',
        optional: true,
        description: '間隔',
      },
      { name: 'start', type: 'number', optional: true, description: '開始' },
      { name: 'end', type: 'number', description: '終了' },
      {
        name: 'unit',
        type: '"hour" | "minute" | "day"',
        optional: true,
        description: '大きい単位も選べる単位',
      },
    ];
    expect(findType(day, 'MixedOptions')).toEqual({
      name: 'MixedOptions',
      description: '合成したオプション',
      properties,
    });
    expect(findFunction(day, 'list').params[0]?.properties).toEqual(properties);
  });

  it('オプションの引数だけに、プロパティを入れる', () => {
    expect(findFunction(day, 'range').params[0]?.properties).toEqual([
      { name: 'start', type: 'number', optional: true, description: '開始' },
    ]);
    expect(findFunction(day, 'toParts').params[1]?.properties).toEqual([
      {
        name: 'largestUnit',
        type: 'Day.Unit',
        optional: true,
        description: '最大の単位',
      },
    ]);
    expect(findFunction(day, 'add').params[1]).not.toHaveProperty('properties');
  });

  it('場合分けの型は、すべての場合のプロパティをまとめる', () => {
    expect(findType(day, 'Parts')).toEqual({
      name: 'Parts',
      description: '分けた結果',
      properties: [
        { name: 'years', type: 'number', optional: true, description: '年数' },
        { name: 'weeks', type: 'number', optional: true, description: '週数' },
        { name: 'days', type: 'number', optional: true },
        { name: 'hours', type: 'number' },
      ],
    });
  });

  it('どちらかの形になる型は、まとめずに型で見せる', () => {
    expect(findType(day, 'Fields')).toEqual({
      name: 'Fields',
      type: '{ week: number } | { day: number }',
      description: 'どちらかの形',
    });
  });
});

it(
  '名前空間の無いパッケージでは、関数と型を一番上に入れる',
  async () => {
    expect(await read('flat')).toEqual({
      version: '1.2.3',
      language: 'ja',
      functions: [
        {
          name: 'first',
          signature: 'first(values)',
          description: '先頭を取得する',
          params: [{ name: 'values', type: 'readonly T[]' }],
          returns: { type: 'T | undefined' },
        },
        {
          name: 'repeat',
          signature: 'repeat(text, count?)',
          description: '繰り返す',
          params: [
            { name: 'text', type: 'string', description: '文字列' },
            {
              name: 'count',
              type: 'number',
              optional: true,
              description: '回数',
            },
          ],
          returns: { type: 'string', description: '繰り返した文字列' },
        },
      ],
      types: [
        { name: 'Kind', type: '"kana" | "kanji"', description: '文字の種類' },
      ],
      namespaces: [],
    });
  },
  TIMEOUT,
);

it(
  '公開していない型が残る場合は例外にする',
  async () => {
    await expect(read('unresolved')).rejects.toThrow('Hidden');
  },
  TIMEOUT,
);
