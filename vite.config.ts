import { copyFileSync } from 'node:fs';
import { defineConfig } from 'vite-plus';

export default defineConfig({
  build: {
    target: 'baseline-widely-available',
    rollupOptions: {
      output: {
        // Keep asset names stable so absolute URLs such as og:image stay valid.
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
  plugins: [
    {
      // CNAME lives at the repository root for branch-based Pages builds; the
      // artifact needs its own copy so Actions deployments keep the domain.
      name: 'copy-cname',
      closeBundle() {
        copyFileSync('CNAME', 'dist/CNAME');
      },
    },
  ],
});
