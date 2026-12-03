import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'vendor',
                test: /node_modules/,
                priority: 30,
              },
              {
                name: 'pixel-art',
                test: /src[\\/]game[\\/]pixelArt\.ts$/,
                priority: 25,
              },
              {
                name: 'game-core',
                test: /src[\\/]game[\\/]/,
                priority: 20,
              },
              {
                name: 'ui-modals',
                test: /src[\\/]components[\\/](InventoryModal|HexenModal|LoreModal|SystemModals)\.tsx$/,
                priority: 15,
              },
            ],
          },
        },
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
