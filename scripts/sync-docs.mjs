import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const distDir = join(root, 'dist');
const docsDir = join(root, 'docs');

if (!existsSync(distDir)) {
  throw new Error('dist/ não encontrado. Execute vite build antes de sincronizar docs/.');
}

// Documentação escrita à mão vive em docs/*.md e precisa sobreviver à cópia do build.
const handwritten = new Map();
if (existsSync(docsDir)) {
  for (const entry of readdirSync(docsDir, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith('.md')) {
      handwritten.set(entry.name, readFileSync(join(docsDir, entry.name)));
    }
  }
}

rmSync(docsDir, { recursive: true, force: true });
mkdirSync(docsDir, { recursive: true });
cpSync(distDir, docsDir, { recursive: true });

for (const [name, contents] of handwritten) {
  writeFileSync(join(docsDir, name), contents);
}

console.log(`docs/ sincronizado a partir de dist/ (${handwritten.size} arquivo(s) .md preservado(s)).`);
