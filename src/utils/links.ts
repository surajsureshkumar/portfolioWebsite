export function isSafeHttpsUrl(value: string): boolean {
  if (!value) {
    return false;
  }
  try {
    const url = new URL(value);
    return url.protocol === "https:";
  } catch {
    return false;
  }
}
export function isUsableImageSrc(value: string): boolean {
  return value.startsWith("/") || isSafeHttpsUrl(value);
}
