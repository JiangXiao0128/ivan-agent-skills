/**
 * star skin build: inject → repack (unpackDir preserved) → full verification.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const MOD = 'C:/Users/江晓/.workbuddy/binaries/node/workspace/node_modules/@electron/asar/lib/';
const { createPackageWithOptions } = require(MOD + 'asar.js');
const disk = require(MOD + 'disk.js');

const BUILD = 'C:/Users/江晓/WorkBuddy/2026-09-12-13-40-17/_skin_build';
const EXTRACT = BUILD + '/wb_extract3';
const SKIN_CSS = BUILD + '/star_skin/skin.css';
const OUT_ASAR = BUILD + '/new_app.asar';
const MAIN_CSS_REL = 'renderer/assets/index-CO57icFH.css';
const ORIG_ASAR = 'C:\\Program Files\\WorkBuddy\\resources\\app.asar';

const M0 = '/* WORKBUDDY_SKIN';
const M1 = '/* END SKIN */';

const info = JSON.parse(fs.readFileSync(BUILD + '/unpack_info.json', 'utf8'));
const manifest = JSON.parse(fs.readFileSync(BUILD + '/manifest.json', 'utf8'));
const phantoms = new Set(manifest.phantoms);
const unpackDirs = info.minimal;
const sizeOf = {}; manifest.entries.forEach(e => { if (e.type === 'file') sizeOf[e.p] = e.size; });
const origUnpacked = info.unpacked.filter(f => !phantoms.has(f));

const step = (n, m) => console.log('\n=== [' + n + '] ' + m + ' ===');

async function main() {
  // ---------- 1. inject ----------
  step(1, 'inject star skin into ' + MAIN_CSS_REL);
  const mainCss = path.join(EXTRACT, MAIN_CSS_REL);
  const before = fs.statSync(mainCss).size;
  let s = fs.readFileSync(mainCss, 'utf8');
  const a = s.indexOf(M0), e = s.lastIndexOf(M1);
  if (a >= 0 && e > a) { s = s.slice(0, a) + s.slice(e + M1.length); console.log('[inject] stripped previous skin block'); }
  else if (a >= 0) { throw new Error('marker start found but no END marker — refusing to append'); }
  s = s + '\n' + fs.readFileSync(SKIN_CSS, 'utf8');
  fs.writeFileSync(mainCss, s);
  const after = fs.statSync(mainCss).size;
  console.log('[inject] css ' + before + ' -> ' + after + ' (+' + (after - before) + ')');
  if ((s.match(/\/\* WORKBUDDY_SKIN/g) || []).length !== 1) throw new Error('marker count != 1');
  console.log('[inject] OK');

  // ---------- 2. repack ----------
  step(2, 'repack with unpackDir preserved');
  const glob = '{' + unpackDirs.join(',') + '}';
  console.log('[pack] unpackDir = ' + glob);
  console.log('[pack] source  = ' + EXTRACT);
  const t0 = Date.now();
  await createPackageWithOptions(EXTRACT, OUT_ASAR, { unpackDir: glob, dot: true });
  const dt = ((Date.now() - t0) / 1000).toFixed(1);
  console.log('[pack] done in ' + dt + 's, bytes = ' + fs.statSync(OUT_ASAR).size);

  // ---------- 3. structure verification ----------
  step(3, 'verify structure');
  const newFsx = disk.readFilesystemSync(OUT_ASAR);
  const nh = newFsx.getHeader();
  const newFiles = [], newUnpacked = [];
  (function walk(n, p) {
    for (const [nm, en] of Object.entries(n.files || {})) {
      const q = p ? p + '/' + nm : nm;
      if (en.files) walk(en, q);
      else { newFiles.push(q); if (en.unpacked) newUnpacked.push(q); }
    }
  })(nh, '');
  console.log('[verify] file count: new=' + newFiles.length + ' expected=' + (18437));
  const missU = origUnpacked.filter(f => !newUnpacked.includes(f));
  const extraU = newUnpacked.filter(f => !origUnpacked.includes(f));
  console.log('[verify] unpacked: new=' + newUnpacked.length + ' expected=' + origUnpacked.length +
              ' missing=' + missU.length + ' extra=' + extraU.length);
  missU.slice(0, 8).forEach(f => console.log('   MISSING-UNPACKED ' + f));
  extraU.slice(0, 8).forEach(f => console.log('   EXTRA-UNPACKED   ' + f));

  // ---------- 4. content verification (only the CSS may differ) ----------
  step(4, 'verify content of every file against the original extraction');
  const origFsx = disk.readFilesystemSync(ORIG_ASAR);
  const oh = origFsx.getHeader();
  const mapOf = h => { const m = new Map(); (function w(n, p) { for (const [nm, en] of Object.entries(n.files || {})) { const q = p ? p + '/' + nm : nm; if (en.files) w(en, q); else m.set(q, en); } })(h, ''); return m; };
  const oMap = mapOf(oh);
  const nMap = mapOf(nh);

  const sha = b => crypto.createHash('sha256').update(b).digest('hex');
  let same = 0, diff = [], errs = [];
  for (const p of newFiles) {
    if (p === MAIN_CSS_REL) continue;
    try {
      const nb = disk.readFileSync(newFsx, p, nMap.get(p));
      const oe = oMap.get(p);
      if (!oe) { diff.push(p + ' (not in original)'); continue; }
      const ob = disk.readFileSync(origFsx, p, oe);
      if (sha(nb) === sha(ob)) same++;
      else diff.push(p + ' (content differs, ' + ob.length + ' -> ' + nb.length + ')');
    } catch (err) { errs.push(p + ' :: ' + err.message); }
  }
  console.log('[verify] identical files: ' + same + ' / ' + (newFiles.length - 1));
  console.log('[verify] differing: ' + diff.length);
  diff.slice(0, 10).forEach(d => console.log('   DIFF ' + d));
  console.log('[verify] read errors: ' + errs.length);
  errs.slice(0, 10).forEach(x => console.log('   ERR  ' + x));

  // ---------- 5. skin present in the new archive ----------
  step(5, 'verify injected skin');
  const cssBuf = disk.readFileSync(newFsx, MAIN_CSS_REL, nMap.get(MAIN_CSS_REL));
  const txt = cssBuf.toString('utf8');
  const checks = {
    'size matches extracted': cssBuf.length === after,
    'start marker': (txt.match(/\/\* WORKBUDDY_SKIN/g) || []).length === 1,
    'end marker': txt.lastIndexOf(M1) > txt.indexOf(M0),
    'animated webp bg': txt.includes('data:image/webp;base64,UklGR'),
    'workbuddy scope': txt.includes('body[data-application-name=workbuddy]'),
    'accent pink': (txt.match(/#ff4d9c/gi) || []).length >= 10,
    'wb token layer': txt.includes('--wb-bg-primary'),
    'cb token layer': txt.includes('--cb-input-background'),
    'star bg on html': /html\{\s*background:linear-gradient[^}]*cover/.test(txt)
  };
  Object.entries(checks).forEach(([k, v]) => console.log((v ? '   OK   ' : '   FAIL ') + k));
  console.log('[verify] css bytes in archive = ' + cssBuf.length);

  const pass = newFiles.length === 18437 && missU.length === 0 && extraU.length === 0 &&
    diff.length === 0 && errs.length === 0 && Object.values(checks).every(Boolean);
  console.log('\n[RESULT] ' + (pass ? 'PASS — archive is byte-identical except the injected skin' : 'FAIL'));
  fs.writeFileSync(BUILD + '/build_report.json', JSON.stringify({
    pass, files: newFiles.length, unpacked: newUnpacked.length, identical: same,
    diff, errs, checks, phantoms: [...phantoms], cssBytes: cssBuf.length,
    outAsarBytes: fs.statSync(OUT_ASAR).size, builtAt: new Date().toISOString()
  }, null, 2));
  if (!pass) process.exit(2);
}
main().catch(err => { console.error('[ERROR]', err); process.exit(1); });
