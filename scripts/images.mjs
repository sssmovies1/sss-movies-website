// Rebuilds favicons, icon, share image, and WebP logo assets from public/mark.png and public/logo.png. Run: node scripts/images.mjs
import fs from 'node:fs'
import sharp from 'sharp'

const fit = (file, w) => sharp(file).resize(w).png().toBuffer()
const squareIcon = async (size, file = 'public/mark.png') => {
  const inner = Math.round(size * 0.88)
  return sharp({ create: { width: size, height: size, channels: 3, background: '#0b0a09' } })
    .composite([{ input: await fit(file, inner) }])
    .png()
    .toBuffer()
}

// Build a standard multi-size .ico (16x16, 32x32, 48x48 PNG frames)
const buildIco = async (sizes) => {
  const frames = await Promise.all(sizes.map(async (s) => ({ s, buf: await squareIcon(s) })))
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0) // reserved
  header.writeUInt16LE(1, 2) // type = icon
  header.writeUInt16LE(frames.length, 4)

  const entries = []
  let offset = 6 + frames.length * 16
  for (const { s, buf } of frames) {
    const entry = Buffer.alloc(16)
    entry.writeUInt8(s === 256 ? 0 : s, 0)
    entry.writeUInt8(s === 256 ? 0 : s, 1)
    entry.writeUInt8(0, 2)
    entry.writeUInt8(0, 3)
    entry.writeUInt16LE(1, 4)
    entry.writeUInt16LE(32, 6)
    entry.writeUInt32LE(buf.length, 8)
    entry.writeUInt32LE(offset, 12)
    entries.push(entry)
    offset += buf.length
  }
  return Buffer.concat([header, ...entries, ...frames.map((f) => f.buf)])
}

await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#000000' } })
  .composite([{ input: await fit('public/logo.png', 860) }])
  .png()
  .toFile('public/share.png')

for (const [name, size] of [
  ['icon.png', 512],
  ['favicon-192x192.png', 192],
  ['favicon-96x96.png', 96],
  ['favicon-48x48.png', 48],
  ['apple-touch-icon.png', 180],
]) {
  fs.writeFileSync(`public/${name}`, await squareIcon(size))
}

fs.writeFileSync('public/favicon.ico', await buildIco([16, 32, 48]))

await sharp('public/logo.png').webp({ quality: 84, alphaQuality: 90 }).toFile('public/logo.webp')
await sharp('public/mark.png').resize(200).webp({ quality: 85, alphaQuality: 90 }).toFile('public/mark.webp')
