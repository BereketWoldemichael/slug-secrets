// Loads data.js (a browser script that sets window.SS) into Node without a browser.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
export function loadData(path = fileURLToPath(new URL('../data.js', import.meta.url))) {
  const ctx = { window: {} };
  vm.runInNewContext(readFileSync(path, 'utf8'), ctx);
  return ctx.window.SS;
}
