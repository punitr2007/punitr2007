import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://punitr2007.github.io',
  base: '/punitr2007',
  trailingSlash: 'always',
  fonts: [
    { provider: fontProviders.google(), name: 'Bricolage Grotesque', cssVariable: '--font-display', weights: [700, 800], styles: ['normal'], subsets: ['latin'], fallbacks: ['system-ui', 'sans-serif'] },
    { provider: fontProviders.google(), name: 'Instrument Sans', cssVariable: '--font-body', weights: [400, 600], styles: ['normal'], subsets: ['latin'], fallbacks: ['system-ui', 'sans-serif'] },
  ],
});
