/**
 * 説明の文章を、比べられる形にする（行の前後の空白と、全体の前後の空行を除く）
 * @param text 説明の文章
 */
export default function normalizeText(text: string) {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .join('\n')
    .trim();
}
