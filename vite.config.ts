import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {pathToFileURL} from 'url';
import {build, defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // GitHub Pages has no SPA rewrites: give every route its own HTML file
      // (keeps the old /about.html-style URLs working) plus a 404 fallback.
      // Each file gets its page's SEO head tags from seo/<route>.html, and its
      // content pre-rendered into #root so search engines can read it without JS.
      {
        name: 'static-route-pages',
        apply: 'build',
        async closeBundle(error?: Error): Promise<void> {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const indexHtml = path.resolve(distDir, 'index.html');
          if (!fs.existsSync(indexHtml)) {
            return;
          }
          const routes = [
            'playground',
            'about',
            'full-body-test',
            'ai-report-analysis',
            'welup',
            'budgetin',
            'zenze',
            'adhd-college-framework',
            '404',
          ];
          const template = fs.readFileSync(indexHtml, 'utf8');
          const seoBlock = /<!-- seo:start[\s\S]*?<!-- seo:end -->/;
          if (!seoBlock.test(template)) {
            throw new Error('index.html is missing the seo:start/seo:end markers');
          }
          const emptyRoot = '<div id="root"></div>';
          if (!template.includes(emptyRoot)) {
            throw new Error('index.html is missing the empty #root element');
          }
          const ssrDir = path.resolve(__dirname, 'node_modules/.prerender');
          await build({
            configFile: false,
            root: __dirname,
            logLevel: 'warn',
            plugins: [react()],
            build: {
              ssr: path.resolve(__dirname, 'src/entry-server.tsx'),
              outDir: ssrDir,
              emptyOutDir: true,
              copyPublicDir: false,
              rollupOptions: {output: {entryFileNames: 'entry-server.mjs'}},
            },
          });
          const entry = pathToFileURL(path.resolve(ssrDir, 'entry-server.mjs')).href;
          const {render} = await import(`${entry}?t=${Date.now()}`);
          // Playground is sized to the window and both pages are noindex.
          const clientOnly = new Set(['playground', '404']);
          for (const route of ['index', ...routes]) {
            const seo = fs.readFileSync(path.resolve(__dirname, 'seo', `${route}.html`), 'utf8').trim();
            let html = template.replace(seoBlock, () => seo);
            if (!clientOnly.has(route)) {
              const page = render(route === 'index' ? '' : route);
              html = html.replace(emptyRoot, () => `<div id="root">${page.html}</div>`);
              if (page.bodyClass) {
                html = html.replace('<body>', () => `<body class="${page.bodyClass}">`);
              }
            }
            fs.writeFileSync(path.resolve(distDir, `${route}.html`), html);
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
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
