import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'legacy-redirect-middleware',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            const url = req.url || '';
            const clean = url.split('?')[0].toLowerCase();
            if (
              clean === '/california/french-lake-english-mountain-quad.shtml' ||
              clean === '/california/french-lake-english-mountain-quad.shtml/'
            ) {
              res.writeHead(301, {
                Location: '/lake/french-lake-english-mountain-quad/',
              });
              res.end();
              return;
            }
            next();
          });
        },
      },
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
              return 'react-vendor';
            }
            if (id.includes('node_modules/leaflet')) {
              return 'leaflet-vendor';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'icons-vendor';
            }
            if (id.includes('/src/data/additionalLakes') || id.includes('/src/data/lakes')) {
              return 'lakes-data';
            }
            if (id.includes('/src/data/stateGuides') || id.includes('/src/data/guides')) {
              return 'guides-data';
            }
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname || '.', '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
