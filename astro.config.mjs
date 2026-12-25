import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://punitr2007.github.io',
  base: '/punitr2007',
  trailingSlash: 'always',
  fonts: [
    { provider: fontProviders.google(), name: 'Space Grotesk', cssVariable: '--font-body', weights: ['300 700'], styles: ['normal'], subsets: ['latin'], fallbacks: ['system-ui', 'sans-serif'] },
    { provider: fontProviders.google(), name: 'IBM Plex Mono', cssVariable: '--font-mono', weights: [400, 500], styles: ['normal'], subsets: ['latin'], fallbacks: ['ui-monospace', 'monospace'] },
  ],
});
