import esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const result = esbuild.buildSync({
  stdin: {
    contents: `
      import { ALL_CONCEPTS } from './src/data/concepts/index';
      import { CATEGORIES, LEARNING_PATHS } from './src/data/categories';
      export const payload = { categories: CATEGORIES, learningPaths: LEARNING_PATHS, concepts: ALL_CONCEPTS };
    `,
    resolveDir: process.cwd(),
    loader: 'ts',
  },
  bundle: true,
  write: false,
  platform: 'node',
  format: 'cjs',
});

const mod = { exports: {} };
const fn = new Function('exports', 'module', result.outputFiles[0].text);
fn(mod.exports, mod);

const outPath = path.join(process.cwd(), 'server', 'seedData.json');
fs.writeFileSync(outPath, JSON.stringify(mod.exports.payload, null, 2), 'utf8');
console.log(
  `Seed data exported: ${mod.exports.payload.categories.length} categories, ${mod.exports.payload.learningPaths.length} paths, ${mod.exports.payload.concepts.length} concepts.`
);
