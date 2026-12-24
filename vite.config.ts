import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Relative paths work on both GitHub Pages (/howflowcanyougo/) and CloudFront (/).
  base: './',
  experimental: {
    // Gives photos the same relative address in the prebuilt HTML and in the browser.
    renderBuiltUrl: (filename, { hostType }) =>
      hostType === 'js' ? `./${filename}` : { relative: true },
  },
  plugins: [react()],
  test: { environment: 'jsdom' },
});
