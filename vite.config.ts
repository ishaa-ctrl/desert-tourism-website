import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const DEV_ROUTES = new Set([
  '/',
  '/about',
  '/about/',
  '/experiences',
  '/experiences/',
  '/services',
  '/services/',
  '/contact',
  '/contact/',
  '/desert-safari-dubai',
  '/desert-safari-dubai/',
  '/holiday-tours-uae',
  '/holiday-tours-uae/',
  '/uae-visit-visa',
  '/uae-visit-visa/',
  '/uae-tour-packages',
  '/uae-tour-packages/',
]);

function spaTemplateDevPlugin(): Plugin {
  return {
    name: 'spa-template-dev',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url?.split('?')[0] ?? '/';
        if (DEV_ROUTES.has(url)) {
          req.url = '/template.html';
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), spaTemplateDevPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: 'template.html',
    },
  },
});
