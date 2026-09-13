/**
 * Robust extractor: walks the asar header and writes every entry to disk.
 * Unpacked entries whose backing file is absent in app.asar.unpacked (phantom
 * entries — e.g. macOS/Linux binaries pruned from the Windows build) are
 * recorded and skipped instead of aborting the whole extraction.
 */
const fs = require('fs');
const path = require('path');

const MOD = 'C:/Users/江晓/.workbuddy/binaries/node/workspace/node_modules/@electron/asar/lib/';
const disk = require(MOD + 'disk.js');
const { Filesystem } = require(MOD + 'filesystem.js');

const SRC = process.argv[2];
const DEST = process.argv[3];
const MANIFEST = process.argv[4];

const { header } = disk.readArchiveHeaderSync(SRC);
// readFilesystemSync initialises headerSize/offsets — required for packed reads
const filesystem = disk.readFilesystemSync(SRC);

const entries = [];
const phantoms = [];
let written = 0, skipped = 0, dirsMade = 0;
const t0 = Date.now();

function walk(node, prefix) {
  for (const [name, en] of Object.entries(node.files || {})) {
    const p = prefix ? prefix + '/' + name : name;
    if (en.files) {
      entries.push({ p, type: 'dir', unpacked: !!en.unpacked });
      walk(en, p);
    } else if (en.link !== undefined) {
      entries.push({ p, type: 'link', link: en.link });
    } else {
      // keep the ORIGINAL entry (offset/size/unpacked/integrity) — readFileSync needs it
      entries.push({ p, type: 'file', unpacked: !!en.unpacked, size: en.size, entry: en });
    }
  }
}
walk(header, '');
console.log('[extract] total entries = ' + entries.length);

for (const e of entries) {
  const out = path.join(DEST, e.p);
  if (e.type === 'dir') {
    fs.mkdirSync(out, { recursive: true });
    dirsMade++;
    continue;
  }
  if (e.type === 'link') {
    try { fs.symlinkSync(e.link, out); } catch (err) { fs.writeFileSync(out, ''); }
    continue;
  }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  try {
    const buf = disk.readFileSync(filesystem, e.p, e.entry);
    fs.writeFileSync(out, buf);
    written++;
  } catch (err) {
    if (e.unpacked && err.code === 'ENOENT') {
      phantoms.push(e.p);
      skipped++;
    } else {
      console.error('[extract] FAILED ' + e.p + ' :: ' + err.message);
      throw err;
    }
  }
}

console.log('[extract] dirs=' + dirsMade + ' files=' + written + ' phantomsSkipped=' + skipped);
console.log('[extract] phantoms (' + phantoms.length + '):');
phantoms.forEach(p => console.log('   PHANTOM ' + p));
console.log('[extract] elapsed ' + ((Date.now() - t0) / 1000).toFixed(1) + 's');

fs.writeFileSync(MANIFEST, JSON.stringify({
  entries,
  phantoms,
  stats: { dirs: dirsMade, files: written, skipped }
}, null, 0));
