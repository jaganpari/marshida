
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const source = 'public/favicon1.webp';
const output = 'public/icons';

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

await mkdir(output, { recursive: true });

for (const size of sizes) {
  const iconSize = Math.round(size * 0.8);

  const icon = await sharp(source)
    .resize(iconSize, iconSize, {
      fit: 'contain',
      background: '#ffffff'
    })
    .png()
    .toBuffer();

  await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: '#ffffff'
    }
  })
    .composite([
      {
        input: icon,
        gravity: 'centre'
      }
    ])
    .png()
    .toFile(`${output}/icon-${size}x${size}.png`);

  console.log(`Generated ${size}x${size}`);
}

console.log('Marshida PWA icons generated successfully!');
