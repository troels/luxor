import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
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
