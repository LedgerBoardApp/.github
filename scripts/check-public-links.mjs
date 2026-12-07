import { readFile } from 'node:fs/promises';
import { contentFiles, references } from './check-content.mjs';

const links = new Set();
for (const file of await contentFiles()) {
  for (const ref of references(await readFile(file, 'utf8'))) {
    if (ref.target.startsWith('https://')) links.add(ref.target);
  }
}

let failures = 0;
for (const link of [...links].sort()) {
  try {
    const response = await fetch(link, {
      signal: AbortSignal.timeout(20000),
      headers: { 'User-Agent': 'LedgerBoard-public-link-check' },
    });
    await response.body?.cancel();
    console.log(`${response.status} ${link}`);
    if (!response.ok) failures++;
  } catch (error) {
    console.error(`FAILED ${link}: ${error.message}`);
    failures++;
  }
}
if (failures) {
  console.error(`${failures} public link(s) failed. New default-branch paths require merge; recheck after launch.`);
  process.exitCode = 1;
}
