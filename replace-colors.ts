import fs from 'fs';
import path from 'path';

function walk(dir: string): string[] {
  let files: string[] = [];
  const items = fs.readdirSync(dir);
  for (const item of items) {
    const fullPath = path.join(dir, item);
    if (fs.statSync(fullPath).isDirectory()) {
      files = files.concat(walk(fullPath));
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      files.push(fullPath);
    }
  }
  return files;
}

const map: Record<string, string> = {
  'bg-[#030014]': 'bg-[var(--bg-app)]',
  'bg-[#050505]': 'bg-[var(--bg-app)]',
  'bg-[#09090b]': 'bg-[var(--bg-app)]',
  'bg-[#0c0c0e]': 'bg-[var(--bg-app)]',
  'bg-[#121214]': 'bg-[var(--bg-surface)]',
  'bg-[#1c1c1f]': 'bg-[var(--bg-surface-hover)]',
  'bg-[#202024]': 'bg-[var(--bg-surface-active)]',
  'bg-[#27272a]': 'bg-[var(--bg-surface-border)]',
  'bg-[#2a2a30]': 'bg-[var(--bg-surface-active)]',
  'border-[#27272a]': 'border-[var(--border-subtle)]',
  'text-white': 'text-[var(--text-primary)]',
  'text-zinc-300': 'text-[var(--text-secondary)]',
  'text-gray-200': 'text-[var(--text-secondary)]',
  'text-gray-300': 'text-[var(--text-secondary)]',
  'text-zinc-400': 'text-[var(--text-tertiary)]',
  'text-gray-400': 'text-[var(--text-tertiary)]',
  'text-gray-500': 'text-[var(--text-tertiary)]',
};

const files = walk('src');

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;
  for (const [key, val] of Object.entries(map)) {
    if (content.includes(key)) {
      content = content.replace(new RegExp(key.replace(/\[/g, '\\[').replace(/\]/g, '\\]'), 'g'), val);
      changed = true;
    }
  }
  if (changed) {
    fs.writeFileSync(file, content, 'utf8');
  }
}
console.log('Done');
