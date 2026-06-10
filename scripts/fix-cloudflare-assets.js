/**
 * Cloudflare Pages silently ignores any directory named `node_modules`.
 * Expo exports vector-icon fonts to `dist/assets/node_modules/@expo/vector-icons/...`,
 * so those fonts never deploy and the app hangs on `useFonts` (white screen).
 *
 * Fix: move the fonts out of the node_modules path and rewrite every reference
 * in the JS bundles so the app requests the new (deployable) location.
 */
const fs = require('fs');
const path = require('path');

const DIST = path.join(__dirname, '..', 'dist');
const FROM_REL = 'assets/node_modules';
const TO_REL = 'assets/vendor';
const FROM_DIR = path.join(DIST, FROM_REL);
const TO_DIR = path.join(DIST, TO_REL);

function rewriteJsReferences() {
  const jsDir = path.join(DIST, '_expo', 'static', 'js', 'web');
  if (!fs.existsSync(jsDir)) return 0;
  let patched = 0;
  for (const file of fs.readdirSync(jsDir)) {
    if (!file.endsWith('.js')) continue;
    const full = path.join(jsDir, file);
    const src = fs.readFileSync(full, 'utf8');
    if (src.includes(FROM_REL)) {
      fs.writeFileSync(full, src.split(FROM_REL).join(TO_REL));
      patched += 1;
    }
  }
  return patched;
}

if (!fs.existsSync(FROM_DIR)) {
  console.log('[fix-cloudflare-assets] No assets/node_modules dir — nothing to move');
} else {
  fs.rmSync(TO_DIR, { recursive: true, force: true });
  fs.renameSync(FROM_DIR, TO_DIR);
  console.log(`[fix-cloudflare-assets] Moved ${FROM_REL} -> ${TO_REL}`);
}

const patched = rewriteJsReferences();
console.log(`[fix-cloudflare-assets] Rewrote references in ${patched} JS bundle(s)`);

// Safety: fail loudly if any node_modules path still exists in dist.
const leftovers = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules') leftovers.push(p);
      else walk(p);
    }
  }
})(DIST);

if (leftovers.length > 0) {
  console.error('[fix-cloudflare-assets] WARNING: node_modules dirs still in dist:', leftovers);
}
