// 生成占位截图（800×500，与现有占位图风格一致）
// 用法: node scripts/gen-placeholder.mjs <文件名> <标签文字(ASCII)>
import { writeFileSync } from 'node:fs'
import { deflateSync } from 'node:zlib'

const W = 800
const H = 500
const BG = [235, 238, 240]
const BORDER = [90, 100, 105]
const TEXT = [140, 150, 155]

// 5×7 点阵字体，仅覆盖占位标签需要的字符
const FONT = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01110', '10001', '10000', '10000', '10000', '10001', '01110'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  G: ['01110', '10001', '10000', '10111', '10001', '10001', '01110'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  J: ['00111', '00010', '00010', '00010', '00010', '10010', '01100'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  Q: ['01110', '10001', '10001', '10001', '10101', '10011', '01111'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
  1: ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  2: ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
  3: ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '-': ['00000', '00000', '00000', '11111', '00000', '00000', '00000'],
  '.': ['00000', '00000', '00000', '00000', '00000', '01100', '01100'],
  '/': ['00001', '00010', '00010', '00100', '01000', '01000', '10000'],
  ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'],
}

function makeImage(label) {
  const px = Buffer.alloc(W * H * 4)
  const set = (x, y, c) => {
    if (x < 0 || y < 0 || x >= W || y >= H) return
    const i = (y * W + x) * 4
    px[i] = c[0]
    px[i + 1] = c[1]
    px[i + 2] = c[2]
    px[i + 3] = 255
  }

  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) set(x, y, BG)

  // 边框
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++)
      if (x < 8 || y < 8 || x >= W - 8 || y >= H - 8) set(x, y, BORDER)

  // 中央方框
  const bw = 260
  const bh = 40
  const bx = (W - bw) >> 1
  const by = 205
  for (let y = by; y < by + bh; y++) for (let x = bx; x < bx + bw; x++) set(x, y, BORDER)

  // 标签文字（点阵，放大 4 倍）
  const scale = 4
  const chars = label.toUpperCase().split('')
  const cw = 6 * scale
  const startX = (W - chars.length * cw) >> 1
  const startY = 270
  chars.forEach((ch, idx) => {
    const glyph = FONT[ch]
    if (!glyph) return
    glyph.forEach((row, ry) => {
      row.split('').forEach((bit, rx) => {
        if (bit !== '1') return
        for (let dy = 0; dy < scale; dy++)
          for (let dx = 0; dx < scale; dx++)
            set(startX + idx * cw + rx * scale + dx, startY + ry * scale + dy, TEXT)
      })
    })
  })
  return px
}

function encodePng(px) {
  const stride = W * 4 + 1
  const raw = Buffer.alloc(stride * H)
  for (let y = 0; y < H; y++) {
    raw[y * stride] = 0
    px.copy(raw, y * stride + 1, y * W * 4, (y + 1) * W * 4)
  }
  const chunk = (type, data) => {
    const len = Buffer.alloc(4)
    len.writeUInt32BE(data.length)
    const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
    const crc = Buffer.alloc(4)
    crc.writeUInt32BE(crc32(body) >>> 0)
    return Buffer.concat([len, body, crc])
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(W, 0)
  ihdr.writeUInt32BE(H, 4)
  ihdr[8] = 8
  ihdr[9] = 6
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

let TABLE = null
function crc32(buf) {
  if (!TABLE) {
    TABLE = new Int32Array(256)
    for (let n = 0; n < 256; n++) {
      let c = n
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
      TABLE[n] = c
    }
  }
  let c = -1
  for (const b of buf) c = TABLE[(c ^ b) & 0xff] ^ (c >>> 8)
  return c ^ -1
}

const [file, label] = process.argv.slice(2)
if (!file || !label) {
  console.error('用法: node scripts/gen-placeholder.mjs <文件名> <标签(ASCII)>')
  process.exit(1)
}
writeFileSync(`docs/public/screenshots/${file}`, encodePng(makeImage(label)))
console.log(`已生成 docs/public/screenshots/${file}`)
