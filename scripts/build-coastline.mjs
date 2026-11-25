// Converts Natural Earth's 110m coastline (public domain) into the small
// binary the Orbital Backdrop draws. Run once; the output is committed.
//
//   node scripts/build-coastline.mjs <path/to/ne_110m_coastline.geojson>
//
// Source: https://github.com/nvkelso/natural-earth-vector (geojson/)
//
// Format, all unsigned LEB128 varints, signed values zigzag-encoded:
//   lineCount
//   per line: pointCount, then lon/lat pairs in 0.05° steps,
//   the first pair absolute and the rest as deltas from the previous one.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { gzipSync } from "node:zlib";

const STEP = 20; // 1 / 0.05°
const input = process.argv[2];
if (!input) {
  console.error("usage: node scripts/build-coastline.mjs <geojson>");
  process.exit(1);
}
const output = resolve("public/orbital/coastline-110m.bin");

const geo = JSON.parse(readFileSync(input, "utf8"));
const bytes = [];
const varint = (n) => {
  while (n > 0x7f) {
    bytes.push((n & 0x7f) | 0x80);
    n >>>= 7;
  }
  bytes.push(n);
};
const zigzag = (n) => (n << 1) ^ (n >> 31);

const lines = [];
for (const feature of geo.features) {
  const { type, coordinates } = feature.geometry;
  const parts = type === "LineString" ? [coordinates] : coordinates;
  for (const part of parts) {
    const points = [];
    for (const [lon, lat] of part) {
      const q = [Math.round(lon * STEP), Math.round(lat * STEP)];
      const last = points[points.length - 1];
      if (!last || last[0] !== q[0] || last[1] !== q[1]) points.push(q);
    }
    if (points.length > 1) lines.push(points);
  }
}

varint(lines.length);
let pointTotal = 0;
for (const points of lines) {
  varint(points.length);
  pointTotal += points.length;
  let px = 0;
  let py = 0;
  for (const [x, y] of points) {
    varint(zigzag(x - px));
    varint(zigzag(y - py));
    px = x;
    py = y;
  }
}

const buffer = Buffer.from(bytes);
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, buffer);
console.log(
  `${lines.length} lines, ${pointTotal} points, ${buffer.length} bytes, ${gzipSync(buffer, { level: 9 }).length} gzip`,
);
