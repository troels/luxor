import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Stamps `docs/sw.js` after production build with the exact list of emitted
 * JS, CSS, WOFF2, and icon files so the installed phone app works 100% offline
 * inside Luxor tombs and temples, and auto-invalidates on new deployments.
 */
function luxorOfflineSwPlugin(): Plugin {
  return {
    name: 'luxor-offline-sw',
    apply: 'build',
    closeBundle() {
      const outDir = path.resolve(process.cwd(), 'docs');
      const swPath = path.join(outDir, 'sw.js');
      if (!fs.existsSync(swPath)) return;

      const assetsDir = path.join(outDir, 'assets');
      const assetFiles = fs.existsSync(assetsDir)
        ? fs
            .readdirSync(assetsDir)
            .filter((f) => /\.(js|css|woff2)$/.test(f))
            .sort()
            .map((f) => `./assets/${f}`)
        : [];

      const precacheList = [
        './',
        './index.html',
        './manifest.webmanifest',
        './icons/icon-192.png',
        './icons/icon-512.png',
        './icons/icon-maskable-512.png',
        './icons/apple-touch-icon.png',
        ...assetFiles,
      ];

      const hash = crypto
        .createHash('sha1')
        .update(precacheList.join('|'))
        .digest('hex')
        .slice(0, 10);

      let swSource = fs.readFileSync(swPath, 'utf8');
      swSource = swSource.replace(
        /const CACHE_NAME = '[^']+';/,
        `const CACHE_NAME = 'luxor-pwa-${hash}';`
      );
      swSource = swSource.replace(
        /const PRECACHE_URLS = \[[\s\S]*?\];/,
        `const PRECACHE_URLS = ${JSON.stringify(precacheList, null, 2)};`
      );
      fs.writeFileSync(swPath, swSource, 'utf8');
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), luxorOfflineSwPlugin()],
  build: {
    outDir: 'docs',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/scheduler/') ||
            id.includes('node_modules/lucide-react/')
          ) {
            return 'vendor-react';
          }
          if (id.includes('/src/data/karnakRooms')) {
            return 'data-karnak';
          }
          if (
            id.includes('/src/data/westBankRooms') ||
            id.includes('/src/data/valleyOfTheKingsRooms') ||
            id.includes('/src/data/valleyOfTheQueensRooms')
          ) {
            return 'data-westbank';
          }
          if (id.includes('/src/data/inscriptions')) {
            return 'data-inscriptions';
          }
          if (
            id.includes('/src/data/signs') ||
            id.includes('/src/data/pharaohs') ||
            id.includes('/src/data/titlesAndGods') ||
            id.includes('/src/data/curriculum') ||
            id.includes('/src/data/layoutHelpers')
          ) {
            return 'data-curriculum';
          }
          return undefined;
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
});
