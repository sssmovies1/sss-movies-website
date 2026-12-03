// Rebuilds the icon and share image from public/mark.png and public/logo.png. Run: node scripts/images.mjs
import sharp from 'sharp'
const fit = (file, w) => sharp(file).resize(w).png().toBuffer()
for (const [out, width, height, file, w] of [['icon.png', 512, 512, 'public/mark.png', 460], ['share.png', 1200, 630, 'public/logo.png', 860]])
  await sharp({ create: { width, height, channels: 3, background: '#000000' } })
    .composite([{ input: await fit(file, w) }]).png().toFile(`public/${out}`)
