import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

function createPng(size) {
  const width = size;
  const height = size;
  const raw = Buffer.alloc((width * 4 + 1) * height);

  const hexToRgb = (hex) => [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];

  const cSkin = hexToRgb("#FDE68A");
  const cHair = hexToRgb("#1E293B");
  const cBand = hexToRgb("#EF4444");
  const cKnot = hexToRgb("#DC2626");
  const cCheek = hexToRgb("#FDA4AF");
  const cWhite = [255, 255, 255];
  const cTunic = hexToRgb("#38BDF8");
  const cTunicInner = hexToRgb("#0284C7");
  const cStar = hexToRgb("#FACC15");

  const dist = (x1, y1, x2, y2) => Math.hypot(x1 - x2, y1 - y2);

  function inStar(px, py, cx, cy, outerR, innerR) {
    const dx = px - cx;
    const dy = py - cy;
    const angle = Math.atan2(dy, dx) + Math.PI / 2;
    const norm = ((angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const step = Math.PI / 5;
    const idx = Math.floor(norm / step);
    const frac = (norm - idx * step) / step;
    const r1 = idx % 2 === 0 ? outerR : innerR;
    const r2 = idx % 2 === 0 ? innerR : outerR;
    const maxR = r1 + (r2 - r1) * frac;
    return Math.hypot(dx, dy) <= maxR;
  }

  for (let y = 0; y < height; y++) {
    const rowStart = y * (width * 4 + 1);
    raw[rowStart] = 0; // filter none
    const ny = y / height;

    for (let x = 0; x < width; x++) {
      const nx = x / width;
      const offset = rowStart + 1 + x * 4;

      // Background radial gradient
      const dBg = Math.min(1, dist(nx, ny, 0.5, 0.48) / 0.65);
      let r = Math.round(52 * (1 - dBg) + 25 * dBg);
      let g = Math.round(54 * (1 - dBg) + 29 * dBg);
      let b = Math.round(62 * (1 - dBg) + 46 * dBg);
      let a = 255;

      // Body capsule
      const inBody = ny >= 0.58 && ny <= 0.81 && ((nx >= 0.41 && nx <= 0.59) || dist(nx, ny, 0.41, 0.695) <= 0.115 || dist(nx, ny, 0.59, 0.695) <= 0.115);

      if (inBody) {
        [r, g, b] = nx >= 0.39 && nx <= 0.61 ? cTunicInner : cTunic;
        if (inStar(nx, ny, 0.5, 0.7, 0.075, 0.032)) {
          [r, g, b] = cStar;
        }
      }

      // Hands
      if (dist(nx, ny, 0.225, 0.6) <= 0.062 || dist(nx, ny, 0.775, 0.63) <= 0.062) {
        [r, g, b] = cSkin;
      }

      // Head
      if (dist(nx, ny, 0.5, 0.4) <= 0.218) {
        [r, g, b] = cSkin;
        // Hair upper dome
        if (ny < 0.37 && dist(nx, ny, 0.5, 0.44) > 0.155) {
          [r, g, b] = cHair;
        }
      }

      // Red headband
      if (ny >= 0.298 && ny <= 0.352 && ((nx >= 0.305 && nx <= 0.695) || dist(nx, ny, 0.305, 0.325) <= 0.027 || dist(nx, ny, 0.695, 0.325) <= 0.027)) {
        [r, g, b] = cBand;
      }
      if (dist(nx, ny, 0.692, 0.325) <= 0.036) {
        [r, g, b] = cKnot;
      }

      // Cheeks
      if (dist(nx, ny, 0.363, 0.442) <= 0.031 || dist(nx, ny, 0.637, 0.442) <= 0.031) {
        [r, g, b] = cCheek;
      }

      // Eyes + Shine
      if (dist(nx, ny, 0.406, 0.388) <= 0.034 || dist(nx, ny, 0.594, 0.388) <= 0.034) {
        [r, g, b] = cHair;
      }
      if (dist(nx, ny, 0.416, 0.376) <= 0.012 || dist(nx, ny, 0.604, 0.376) <= 0.012) {
        [r, g, b] = cWhite;
      }

      // Smile arc
      const dSmile = dist(nx, ny, 0.5, 0.445);
      if (ny >= 0.46 && dSmile >= 0.042 && dSmile <= 0.066 && nx >= 0.435 && nx <= 0.565) {
        [r, g, b] = cHair;
      }

      raw[offset] = r;
      raw[offset + 1] = g;
      raw[offset + 2] = b;
      raw[offset + 3] = a;
    }
  }

  const crcTable = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crcTable[n] = c;
  }
  const crc32 = (buf) => {
    let c = 0xffffffff;
    for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  };
  const chunk = (type, data) => {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const name = Buffer.from(type, "ascii");
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(Buffer.concat([name, data])), 0);
    return Buffer.concat([len, name, data, crc]);
  };

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA

  const compressed = zlib.deflateSync(raw);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", compressed), chunk("IEND", Buffer.alloc(0))]);
}

fs.mkdirSync("public", { recursive: true });
fs.writeFileSync(path.join("public", "icon-192.png"), createPng(192));
fs.writeFileSync(path.join("public", "icon-512.png"), createPng(512));
console.log("Berhasil membuat public/icon-192.png dan public/icon-512.png");
