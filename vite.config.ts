import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function spaTemplateDevPlugin(): Plugin {
  return {
    name: 'spa-template-dev',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url?.split('?')[0] ?? '/';
        if (
          url === '/' ||
          url === '/about' ||
          url === '/about/' ||
          url === '/experiences' ||
          url === '/experiences/' ||
          url === '/services' ||
          url === '/services/' ||
          url === '/contact' ||
          url === '/contact/'
        ) {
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
