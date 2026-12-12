import generateIndexFiles, {
  TYPED_NAMESPACE_DIR,
} from '@fringeworks/dev/generateIndexFiles';
import fs from 'fs';
import * as prettier from 'prettier';

// 値の種類ごとの名前空間（`YearMonth/` など）は、型と同じ名前の名前空間として export する
const indexPaths = generateIndexFiles({
  exportAllAsWithType: [TYPED_NAMESPACE_DIR],
});

// 作成したindexファイルをPrettierで整形
for (const indexPath of indexPaths) {
  const options = await prettier.resolveConfig(indexPath);
  const source = fs.readFileSync(indexPath, 'utf8');
  const formatted = await prettier.format(source, {
    ...options,
    filepath: indexPath,
  });
  fs.writeFileSync(indexPath, formatted);
}
