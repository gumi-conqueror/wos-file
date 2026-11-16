import test from 'node:test';
import assert from 'node:assert/strict';
import { MARKER_COUNT } from '../dist/index.js';
import { writeWos, readWos } from '../dist/index.js';
test('WOS fixed layout, bit order, header values and trailing bytes', () => {
  const markers = new Uint8Array(MARKER_COUNT);
  for (const i of [0, 2, 7, 8, 49151]) markers[i] = 255;
  const p = { bpm: 96.5, shift: -1.25, fadeoutMs: 32, noisegateDb: -48, markers };
  const bytes = writeWos(p);
  assert.equal(bytes.length, 6168);
  assert.equal(bytes[24], 0xa1);
  assert.equal(bytes[25], 0x80);
  assert.equal(bytes[6167], 1);
  assert.ok(bytes.slice(26, 6167).every((n) => n === 0));
  const v = new DataView(bytes.buffer);
  assert.equal(v.getFloat64(0, true), 96.5);
  assert.equal(v.getFloat64(8, true), -1.25);
  assert.equal(v.getInt32(16, true), 32);
  assert.equal(v.getInt32(20, true), -48);
  const restored = readWos(Uint8Array.from([...bytes, 255]));
  assert.equal(restored.bpm, p.bpm);
  assert.deepEqual(
    Array.from(restored.markers).flatMap((n, i) => (n ? [i] : [])),
    [0, 2, 7, 8, 49151],
  );
  assert.throws(() => readWos(bytes.slice(1)));
  assert.throws(() => writeWos({ ...p, bpm: 0 }));
  assert.throws(() => writeWos({ ...p, shift: Infinity }));
  assert.throws(() => writeWos({ ...p, fadeoutMs: 1.2 }));
  const empty = writeWos({ ...p, markers: new Uint8Array(MARKER_COUNT) });
  assert.ok(empty.slice(24).every((n) => n === 0));
});
