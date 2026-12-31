import fs from 'fs';
import path from 'path';
import {buildSync} from 'esbuild';
import {defineConfig} from 'vite';

function bundleStaticDataJs() {
  buildSync({
    entryPoints: [path.resolve(__dirname, 'src/data/index.ts')],
    outfile: path.resolve(__dirname, 'js/data.js'),
    bundle: true,
    format: 'iife',
    target: ['es2020'],
    charset: 'utf8',
    banner: {
      js: '/* Auto-generated from src/data/index.ts for zero-build GitHub Pages compatibility. Do not edit directly. */',
    },
  });
}

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      {
        name: 'bundle-static-dossier-data',
        buildStart() {
          bundleStaticDataJs();
        },
        configureServer() {
          bundleStaticDataJs();
        },
      },
      // Ensures pure static GitHub Pages directories (css/, js/) are copied
      // verbatim into dist/ alongside index.html during preview builds.
      {
        name: 'copy-static-dossier-dirs',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          for (const dirName of ['css', 'js']) {
            const srcDir = path.resolve(__dirname, dirName);
            const destDir = path.resolve(distDir, dirName);
            if (fs.existsSync(distDir) && fs.existsSync(srcDir)) {
              fs.cpSync(srcDir, destDir, {recursive: true, force: true});
            }
          }
        },
      },
    ],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
