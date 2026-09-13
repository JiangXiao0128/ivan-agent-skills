const fs = require('fs');
const path = require('path');
const MOD = 'C:/Users/江晓/.workbuddy/binaries/node/workspace/node_modules/@electron/asar/lib/';
const disk = require(MOD + 'disk.js');

const ASAR = process.argv[2];
const { header } = disk.readArchiveHeaderSync(ASAR);

const unpacked = [];
const all = [];
function walk(node, prefix) {
  for (const [name, entry] of Object.entries(node.files || {})) {
    const p = prefix ? prefix + '/' + name : name;
    if (entry.files) walk(entry, p);
    else { all.push({p, unpacked: !!entry.unpacked, size: entry.size}); if (entry.unpacked) unpacked.push(p); }
  }
}
walk(header, '');
console.log('TOTAL_FILES=' + all.length);
console.log('TOTAL_UNPACKED=' + unpacked.length);

// Determine which directories are FULLY unpacked -> can use --unpack-dir
const dirStats = {};
for (const f of all) {
  const d = path.posix.dirname(f.p);
  if (!dirStats[d]) dirStats[d] = { on: 0, off: 0 };
  dirStats[d][f.unpacked ? 'on' : 'off']++;
}
const fullDirs = Object.entries(dirStats).filter(([d, s]) => s.on > 0 && s.off === 0).map(([d]) => d);
const partial = Object.entries(dirStats).filter(([d, s]) => s.on > 0 && s.off > 0);
console.log('FULLY_UNPACKED_DIRS=' + fullDirs.length);
console.log('PARTIAL_DIRS=' + partial.length);
partial.slice(0, 20).forEach(([d, s]) => console.log('  PARTIAL', d, JSON.stringify(s)));

// Minimal dir set: top-most fully-unpacked dirs
const minimal = fullDirs.filter(d => !fullDirs.some(o => o !== d && (d === o || d.startsWith(o + '/'))));
console.log('MINIMAL_UNPACK_DIRS=' + minimal.length);
minimal.forEach(d => console.log('  DIR', d));

// leftover unpacked files not covered by minimal dirs
const covered = f => minimal.some(d => f === d || f.startsWith(d + '/'));
const leftovers = unpacked.filter(f => !covered(f));
console.log('LEFTOVER_UNPACKED_FILES=' + leftovers.length);
leftovers.slice(0, 30).forEach(f => console.log('  LOOSE', f));

// extensions of unpacked
const ext = {};
unpacked.forEach(f => { const e = path.posix.extname(f) || '(none)'; ext[e] = (ext[e] || 0) + 1; });
console.log('=== UNPACKED EXTENSIONS ===');
Object.entries(ext).sort((a,b)=>b[1]-a[1]).forEach(([e,c])=>console.log(' ', e, c));

// target css
console.log('=== TARGET CSS ===');
all.filter(f => /^renderer\/assets\/index-.*\.css$/.test(f.p)).forEach(f => console.log(' ', f.p, f.size, 'unpacked=' + f.unpacked));

fs.writeFileSync(process.argv[3], JSON.stringify({ unpacked, minimal, leftovers }, null, 0));
