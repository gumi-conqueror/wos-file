export const MARKER_COUNT = 49152;

/** Pack the fixed WOS marker bitmap in MSB-first order. */
export function packMarkers(markers: ArrayLike<number>): Uint8Array {
  if (markers.length !== MARKER_COUNT) throw new RangeError('Expected 49152 marker positions');
  const bytes = new Uint8Array(MARKER_COUNT / 8);
  for (let i = 0; i < MARKER_COUNT; i++) {
    const marker = markers[i];
    if (marker === undefined || !Number.isFinite(marker)) throw new RangeError('Invalid marker');
    if (marker !== 0) bytes[i >> 3] = (bytes[i >> 3] ?? 0) | (128 >> (i % 8));
  }
  return bytes;
}
