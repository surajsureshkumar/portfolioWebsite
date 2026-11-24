export function blendWithWave(originalColor: string): string {
  return (
    "color-mix(in srgb, var(--wave-color, transparent) calc(var(--wave-intensity, 0) * 100%), " +
    originalColor +
    ")"
  );
}
