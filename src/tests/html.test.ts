import { describe, expect, test } from 'vitest';
import { stripHtmlTags } from '@/lib/html';

describe('stripHtmlTags', () => {
  test('タグを取り除く', () => {
    expect(stripHtmlTags('<p>古池や<br/>蛙飛びこむ</p>')).toBe(
      '古池や蛙飛びこむ'
    );
  });

  test.each([
    '<scr<script>ipt>alert(1)</script>',
    '<<script>script>alert(1)<</script>/script>',
  ])('入れ子のタグでも <script が残らない: %s', (html) => {
    expect(stripHtmlTags(html)).not.toMatch(/<script/i);
  });

  test('タグがなければそのまま返す', () => {
    expect(stripHtmlTags('水の音\n松尾芭蕉')).toBe('水の音\n松尾芭蕉');
  });
});
