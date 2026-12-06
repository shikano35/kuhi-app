import { describe, expect, test } from 'vitest';
import { isRemoteImage } from '@/lib/image';

describe('isRemoteImage', () => {
  test.each([
    'https://www.bunka.pref.mie.lg.jp/Miebunka/rest/media/L?cls=mica_image05_m&pkey=0000000017',
    'https://upload.wikimedia.org/wikipedia/commons/a.jpg',
    'http://example.com/a.jpg',
    'HTTPS://example.com/a.jpg',
    '//cdn.example.com/a.jpg',
    '  https://example.com/a.jpg',
  ])('外部画像と判定する: %s', (src) => {
    expect(isRemoteImage(src)).toBe(true);
  });

  test.each(['/images/hero-bg.jpg', 'images/a.webp', ''])(
    'サイト内の画像は外部画像と判定しない: %s',
    (src) => {
      expect(isRemoteImage(src)).toBe(false);
    }
  );
});
