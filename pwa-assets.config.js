import {
  defineConfig,
  minimal2023Preset,
} from '@vite-pwa/assets-generator/config'

// Regenerate icons with: npm run generate-pwa-assets
export default defineConfig({
  headLinkOptions: {
    preset: '2023',
  },
  preset: {
    ...minimal2023Preset,
    // The source already has its own dark background and padding.
    maskable: { ...minimal2023Preset.maskable, padding: 0, resizeOptions: { background: '#03012D' } },
    apple: { ...minimal2023Preset.apple, padding: 0, resizeOptions: { background: '#03012D' } },
  },
  images: ['public/icon.svg'],
})
