import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://vntradinglogistics.com',
  compressHTML: true,
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
});
