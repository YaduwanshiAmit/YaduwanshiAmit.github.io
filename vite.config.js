import { defineConfig } from 'vite';
import { head, body } from './src/page.js';

export default defineConfig({
  base: './',   // relative paths: works at user.github.io and user.github.io/repo/
  plugins: [{
    name: 'static-page',
    transformIndexHtml: { order: 'pre', handler: (html) => html.replace('<!--head-->', () => head).replace('<!--body-->', () => body) },
  }],
  server: { port: Number(process.env.PORT) || 5173, open: false },
  build: { target: 'es2020', assetsInlineLimit: 0 },
});
