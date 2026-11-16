# wos-file

Read and write the fixed 6,168-byte WOS format.
The package has no runtime dependencies. It accepts and returns Uint8Array values and works in browsers and Node.js.

## Install

```sh
npm install github:gumi-conqueror/wos-file
```

Git installs build the TypeScript source with npm. Use Node.js 26.x for development.

## Use

```ts
import { readWos, writeWos } from '@gumi-conqueror/wos-file';

const project = readWos(bytes);
const saved = writeWos(project);
```

The layout is 24 header bytes followed by 6,144 bitmap bytes. Header fields are little-endian BPM and shift doubles, then signed 32-bit fadeout milliseconds and noisegate dB. Markers use MSB-first bit order. The reader accepts trailing bytes. The writer emits exactly 6,168 bytes.

## Develop

```sh
npm ci
npm test
npm pack
```

[MIT](LICENSE)
