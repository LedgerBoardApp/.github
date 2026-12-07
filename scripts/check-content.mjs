import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('../', import.meta.url));

export async function contentFiles(directory = root) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (['.git', 'node_modules'].includes(entry.name)) continue;
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await contentFiles(full));
    else if (/\.(md|svg|yml)$/.test(entry.name)) files.push(full);
  }
  return files;
}

export function references(text) {
  return [
    ...[...text.matchAll(/(!?)\[([^\]]*)\]\(([^)\s]+)\)/g)].map(match => ({
      image: match[1] === '!', alt: match[2], target: match[3],
    })),
    ...[...text.matchAll(/<img\b[^>]*>/gi)].map(([tag]) => ({
      image: true, alt: /\balt="([^"]*)"/i.exec(tag)?.[1] ?? '',
      target: /\bsrc="([^"]*)"/i.exec(tag)?.[1] ?? '',
    })),
    ...[...text.matchAll(/^\s+url:\s+(https:\/\/\S+)/gm)].map(match => ({
      image: false, target: match[1],
    })),
  ];
}

export function publicCopyErrors(text) {
  const errors = [];
  if (/(?:\b[A-Za-z]:[\\/]|\/(?:Users|home)\/|\\\\[A-Za-z0-9_-]+\\)/.test(text)) errors.push('machine-specific path');
  if (/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(text)) errors.push('personal or unapproved email');
  if (/\b(?:github_pat_[A-Za-z0-9_]+|gh[pousr]_[A-Za-z0-9]+|AKIA[A-Z0-9]{16})\b/.test(text)) errors.push('credential-shaped value');
  if (/https?:\/\/(?:localhost|127\.0\.0\.1|[^/\s]+\.internal)(?:[:/]|$)/i.test(text)) errors.push('internal URL');
  return errors;
}

export async function checkDocument(file, text) {
  const errors = publicCopyErrors(text);
  for (const ref of references(text)) {
    if (ref.image && !ref.alt?.trim()) errors.push(`missing alt text: ${ref.target}`);
    if (!ref.target) { errors.push('empty reference'); continue; }
    if (/^https:\/\//.test(ref.target)) {
      const url = new URL(ref.target);
      if (url.username || url.password) errors.push('URL credentials');
      const prefix = 'https://raw.githubusercontent.com/LedgerBoardApp/.github/main/';
      if (!ref.target.startsWith(prefix)) continue;
      const local = path.join(root, ref.target.slice(prefix.length));
      try { await stat(local); } catch (error) {
        if (error.code !== 'ENOENT') throw error;
        errors.push(`missing profile image: ${ref.target}`);
      }
    } else if (/^[a-z]+:/i.test(ref.target)) errors.push(`unsupported URL: ${ref.target}`);
    else {
      const [relative, anchor] = ref.target.split('#');
      const target = path.resolve(path.dirname(file), decodeURIComponent(relative || path.basename(file)));
      if (!target.startsWith(root)) { errors.push(`reference escapes repository: ${ref.target}`); continue; }
      try {
        await stat(target);
        if (anchor && target.endsWith('.md')) {
          const body = await readFile(target, 'utf8');
          const headings = [...body.matchAll(/^#+ (.+)$/gm)].map(match =>
            match[1].toLowerCase().replace(/[^\w -]/g, '').replace(/ /g, '-'));
          if (!headings.includes(anchor)) errors.push(`missing anchor: ${ref.target}`);
        }
      } catch (error) {
        if (error.code !== 'ENOENT') throw error;
        errors.push(`missing reference: ${ref.target}`);
      }
    }
  }
  return errors;
}
