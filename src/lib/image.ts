export function isRemoteImage(src: string): boolean {
  return /^(https?:)?\/\//i.test(src.trim());
}
