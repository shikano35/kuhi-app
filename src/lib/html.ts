const HTML_TAG_PATTERN = /<[^>]*>/g;

/**
 * HTML タグを取り除いてテキストにする。
 * `<scr<script>ipt>` のように除去後に新しいタグが現れる入力に備え、変化がなくなるまで繰り返す。
 */
export function stripHtmlTags(html: string): string {
  let previous: string;
  let current = html;
  do {
    previous = current;
    current = current.replace(HTML_TAG_PATTERN, '');
  } while (current !== previous);
  return current;
}
