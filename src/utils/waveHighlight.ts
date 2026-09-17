// Lets normal page elements (text, buttons, the avatar border) catch
// the background wave's color as the wave front passes over them.
//
// How the pieces fit together:
// 1. An element opts in with the data-wave-highlight attribute and
//    colors itself with blendWithWave(itsNormalColor).
// 2. The animation loop in HexagonBackground finds every opted in
//    element each frame, works out how close the wave front is to it
//    (the same math the hexagons use), and writes that 0 to 1 value
//    into the element's --wave-intensity CSS variable. It also keeps
//    --wave-color set to the current sweep's color.
// 3. blendWithWave mixes the two: at intensity 0 the element shows
//    exactly its normal color, at intensity 1 it fully wears the wave
//    color, and it slides smoothly in between as the front passes.
//
// Before any JavaScript runs (and for visitors with reduced motion),
// the variables fall back to intensity 0, so the element just shows
// its normal color. Server and client render identical styles, so
// this cannot cause hydration errors.
export function blendWithWave(originalColor: string): string {
  return (
    "color-mix(in srgb, var(--wave-color, transparent) calc(var(--wave-intensity, 0) * 100%), " +
    originalColor +
    ")"
  );
}
