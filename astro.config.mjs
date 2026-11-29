import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

export default defineConfig({
  // Domain produksi: dipakai untuk canonical URL, og:url, dan sitemap
  site: 'https://camilafaiza.dev',
  integrations: [sitemap(), mdx()],
  vite: { plugins: [tailwindcss()] },
  // Font di-download & di-self-host saat build (tanpa request ke Google di runtime)
  fonts: [
    { provider: fontProviders.google(), name: 'Space Grotesk', cssVariable: '--font-space-grotesk', weights: ['400 700'] },
    { provider: fontProviders.google(), name: 'Inter', cssVariable: '--font-inter', weights: ['400 700'] },
    { provider: fontProviders.google(), name: 'JetBrains Mono', cssVariable: '--font-jetbrains-mono', weights: [400, 500] },
  ],
});
