// Returns true only for well formed https:// URLs. Anything else
// (empty strings, plain text, javascript: URLs) is rejected, so a
// bad value in a data file can never become a clickable link.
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

// Returns true for image sources the site will render: a local file
// in /public (a path starting with "/") or a well formed https URL.
// Anything else is ignored and a placeholder shows instead.
export function isUsableImageSrc(value: string): boolean {
  return value.startsWith("/") || isSafeHttpsUrl(value);
}
