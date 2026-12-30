import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import fs from 'node:fs';
import { pages } from './src/data/seo';

/** Writes one HTML file per route, so direct visits and social previews get the right title and description. */
function routeHtml(siteUrl: string): Plugin {
  return {
    name: 'route-html',
    apply: 'build',
    closeBundle() {
      const base = fs.readFileSync('dist/index.html', 'utf8').replaceAll('%SITE%', siteUrl);
      for (const [path, { title, description }] of Object.entries(pages)) {
        const html = base
          .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
          .replace(/(name="description" content=")[^"]*/, `$1${description}`)
          .replace(/(property="og:title" content=")[^"]*/, `$1${title}`)
          .replace(/(property="og:description" content=")[^"]*/, `$1${description}`);
        const dir = `dist${path === '/' ? '' : path}`;
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(`${dir}/index.html`, html);
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const preview = mode === 'preview-file';
  return {
    plugins: [react(), preview ? viteSingleFile() : routeHtml(process.env.VITE_SITE_URL ?? '')],
    build: preview ? { outDir: 'dist-preview' } : {},
  };
});
