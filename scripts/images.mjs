// Rebuilds the icon and share image from public/logo.svg. Run: node scripts/images.mjs
import sharp from 'sharp'
const logo = (w) => sharp('public/logo.svg', { density: 300 }).resize(w).png().toBuffer()
for (const [out, width, height, w] of [['icon.png', 512, 512, 430], ['share.png', 1200, 630, 560]])
  await sharp({ create: { width, height, channels: 3, background: '#0B0A09' } })
    .composite([{ input: await logo(w) }]).png().toFile(`public/${out}`)
