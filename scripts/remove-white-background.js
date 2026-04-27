const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);

const [inputPath, outputPath] = process.argv.slice(2);

if (!inputPath || !outputPath) {
  console.error("Usage: node scripts/remove-white-background.js input.png output.png");
  process.exit(2);
}

function decodePng(buffer) {
  if (!buffer.subarray(0, 8).equals(PNG_SIGNATURE)) {
    throw new Error(`${inputPath} is not a PNG.`);
  }

  let offset = 8;
  let ihdr;
  const idatChunks = [];

  while (offset < buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.toString("ascii", offset + 4, offset + 8);
    const data = buffer.subarray(offset + 8, offset + 8 + length);
    offset += 12 + length;

    if (type === "IHDR") {
      ihdr = {
        width: data.readUInt32BE(0),
        height: data.readUInt32BE(4),
        bitDepth: data[8],
        colorType: data[9],
        interlace: data[12],
      };
    } else if (type === "IDAT") {
      idatChunks.push(data);
    } else if (type === "IEND") {
      break;
    }
  }

  if (!ihdr) {
    throw new Error(`${inputPath} is missing IHDR.`);
  }

  if (ihdr.bitDepth !== 8 || ihdr.interlace !== 0) {
    throw new Error(`${inputPath} must be a non-interlaced 8-bit PNG.`);
  }

  const sourceBpp = getSourceBytesPerPixel(ihdr.colorType);
  const inflated = zlib.inflateSync(Buffer.concat(idatChunks));
  const scanlineLength = ihdr.width * sourceBpp;
  const raw = Buffer.alloc(ihdr.height * scanlineLength);
  let inputOffset = 0;
  let rawOffset = 0;
  let previousRow = Buffer.alloc(scanlineLength);

  for (let y = 0; y < ihdr.height; y += 1) {
    const filter = inflated[inputOffset];
    inputOffset += 1;
    const row = Buffer.from(inflated.subarray(inputOffset, inputOffset + scanlineLength));
    inputOffset += scanlineLength;
    unfilterRow(row, previousRow, filter, sourceBpp);
    row.copy(raw, rawOffset);
    previousRow = row;
    rawOffset += scanlineLength;
  }

  const rgba = Buffer.alloc(ihdr.width * ihdr.height * 4);

  for (let source = 0, target = 0; source < raw.length; source += sourceBpp, target += 4) {
    if (ihdr.colorType === 2) {
      rgba[target] = raw[source];
      rgba[target + 1] = raw[source + 1];
      rgba[target + 2] = raw[source + 2];
      rgba[target + 3] = 255;
    } else if (ihdr.colorType === 6) {
      rgba[target] = raw[source];
      rgba[target + 1] = raw[source + 1];
      rgba[target + 2] = raw[source + 2];
      rgba[target + 3] = raw[source + 3];
    }
  }

  return {
    width: ihdr.width,
    height: ihdr.height,
    data: rgba,
  };
}

function getSourceBytesPerPixel(colorType) {
  if (colorType === 2) {
    return 3;
  }

  if (colorType === 6) {
    return 4;
  }

  throw new Error(`${inputPath} uses unsupported PNG color type ${colorType}.`);
}

function unfilterRow(row, previousRow, filter, bpp) {
  for (let i = 0; i < row.length; i += 1) {
    const left = i >= bpp ? row[i - bpp] : 0;
    const up = previousRow[i] ?? 0;
    const upLeft = i >= bpp ? previousRow[i - bpp] : 0;

    if (filter === 1) {
      row[i] = (row[i] + left) & 0xff;
    } else if (filter === 2) {
      row[i] = (row[i] + up) & 0xff;
    } else if (filter === 3) {
      row[i] = (row[i] + Math.floor((left + up) / 2)) & 0xff;
    } else if (filter === 4) {
      row[i] = (row[i] + paeth(left, up, upLeft)) & 0xff;
    } else if (filter !== 0) {
      throw new Error(`${inputPath} uses unsupported PNG filter ${filter}.`);
    }
  }
}

function paeth(left, up, upLeft) {
  const estimate = left + up - upLeft;
  const leftDistance = Math.abs(estimate - left);
  const upDistance = Math.abs(estimate - up);
  const upLeftDistance = Math.abs(estimate - upLeft);

  if (leftDistance <= upDistance && leftDistance <= upLeftDistance) {
    return left;
  }

  if (upDistance <= upLeftDistance) {
    return up;
  }

  return upLeft;
}

function removeEdgeWhite(image) {
  const { width, height, data } = image;
  const visited = new Uint8Array(width * height);
  const queue = [];
  const transparent = [];

  for (let x = 0; x < width; x += 1) {
    queue.push([x, 0], [x, height - 1]);
  }

  for (let y = 0; y < height; y += 1) {
    queue.push([0, y], [width - 1, y]);
  }

  while (queue.length > 0) {
    const [x, y] = queue.pop();

    if (x < 0 || y < 0 || x >= width || y >= height) {
      continue;
    }

    const visitedIndex = y * width + x;
    if (visited[visitedIndex]) {
      continue;
    }
    visited[visitedIndex] = 1;

    if (!isEdgeWhite(data, visitedIndex * 4)) {
      continue;
    }

    transparent.push([x, y]);
    queue.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }

  for (const [x, y] of transparent) {
    data[(y * width + x) * 4 + 3] = 0;
  }

  // Feather the immediate white halo without deleting interior whites.
  for (const [x, y] of transparent) {
    for (let nx = Math.max(0, x - 1); nx < Math.min(width, x + 2); nx += 1) {
      for (let ny = Math.max(0, y - 1); ny < Math.min(height, y + 2); ny += 1) {
        const index = (ny * width + nx) * 4;
        if (
          data[index + 3] > 0 &&
          data[index] >= 245 &&
          data[index + 1] >= 245 &&
          data[index + 2] >= 245
        ) {
          data[index + 3] = Math.min(data[index + 3], 96);
        }
      }
    }
  }
}

function isEdgeWhite(data, offset) {
  const r = data[offset];
  const g = data[offset + 1];
  const b = data[offset + 2];
  const a = data[offset + 3];
  return a > 0 && r >= 238 && g >= 238 && b >= 238 && Math.max(r, g, b) - Math.min(r, g, b) <= 24;
}

function encodeRgbaPng(image) {
  const { width, height, data } = image;
  const raw = Buffer.alloc(height * (1 + width * 4));

  for (let y = 0; y < height; y += 1) {
    const rowStart = y * (1 + width * 4);
    raw[rowStart] = 0;
    data.copy(raw, rowStart + 1, y * width * 4, (y + 1) * width * 4);
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  return Buffer.concat([
    PNG_SIGNATURE,
    createChunk("IHDR", ihdr),
    createChunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
    createChunk("IEND", Buffer.alloc(0)),
  ]);
}

function createChunk(type, data) {
  const typeBuffer = Buffer.from(type, "ascii");
  const chunk = Buffer.alloc(12 + data.length);
  chunk.writeUInt32BE(data.length, 0);
  typeBuffer.copy(chunk, 4);
  data.copy(chunk, 8);
  chunk.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])), 8 + data.length);
  return chunk;
}

const crcTable = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k += 1) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  return c >>> 0;
});

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) {
    crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

const input = fs.readFileSync(inputPath);
const image = decodePng(input);
removeEdgeWhite(image);
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, encodeRgbaPng(image));
