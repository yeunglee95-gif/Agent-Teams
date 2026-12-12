#!/usr/bin/env node
// Compares every copied third-party file with its upstream, without changing anything here.
//
//   node scripts/check-upstream.mjs            # every plugins/*/skills/*/sources.json
//   node scripts/check-upstream.mjs media-team # only sources.json files under plugins/media-team
//
// For each source in each sources.json it shallow-fetches the upstream's default branch into a
// temp folder (only the copied paths), byte-compares each copied file with the local copy, and
// prints "unchanged" or the changed files with the new commit, plus the licence file if it
// changed. It always exits 0 and never writes to the repo. Needs Node 18+ and git.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const filter = process.argv[2] || '';

function git(args, cwd) {
  return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } }).trim();
}

function findSourcesFiles() {
  const out = [];
  const plugins = join(ROOT, 'plugins');
  for (const p of readdirSync(plugins).sort()) {
    const skills = join(plugins, p, 'skills');
    if (!existsSync(skills) || !statSync(skills).isDirectory()) continue;
    for (const s of readdirSync(skills).sort()) {
      const f = join(skills, s, 'sources.json');
      if (existsSync(f) && relative(ROOT, f).includes(filter)) out.push(f);
    }
  }
  return out;
}

const short = (sha) => (sha || '').slice(0, 7);

// One shallow, sparse fetch per repo URL; returns { dir, head } or { error }.
const fetched = new Map();
function fetchUpstream(repo, paths, tmp) {
  if (fetched.has(repo)) {
    const f = fetched.get(repo);
    if (f.error) return f;
    const missing = paths.filter((p) => !f.paths.has(p));
    if (missing.length) {
      missing.forEach((p) => f.paths.add(p));
      try {
        git(['sparse-checkout', 'set', '--no-cone', ...[...f.paths].map((p) => '/' + p)], f.dir);
      } catch { /* a path missing upstream is reported per file below */ }
    }
    return f;
  }
  const dir = join(tmp, String(fetched.size));
  let result;
  try {
    git(['clone', '--quiet', '--depth', '1', '--filter=blob:none', '--no-checkout', '--sparse', repo, dir], tmp);
    git(['sparse-checkout', 'set', '--no-cone', ...paths.map((p) => '/' + p)], dir);
    git(['checkout', '--quiet'], dir);
    const head = git(['rev-parse', 'HEAD'], dir);
    let branch = '';
    try { branch = git(['rev-parse', '--abbrev-ref', 'HEAD'], dir); } catch { /* detached */ }
    result = { dir, head, branch, paths: new Set(paths) };
  } catch (e) {
    result = { error: (e.stderr || e.message || String(e)).toString().trim().split('\n').pop() };
  }
  fetched.set(repo, result);
  return result;
}

function same(a, b) {
  if (!existsSync(a) || !existsSync(b)) return false;
  return readFileSync(a).equals(readFileSync(b));
}

const tmp = mkdtempSync(join(tmpdir(), 'check-upstream-'));
try {
  const files = findSourcesFiles();
  if (!files.length) console.log(`No sources.json found under plugins/*/skills/*/${filter ? ` matching "${filter}"` : ''}.`);
  for (const file of files) {
    const skillDir = dirname(file);
    let doc;
    try {
      doc = JSON.parse(readFileSync(file, 'utf8'));
    } catch (e) {
      console.log(`\n${relative(ROOT, file)}: not valid JSON (${e.message})`);
      continue;
    }
    console.log(`\n== ${relative(ROOT, skillDir)}`);
    for (const src of doc.sources || []) {
      const label = `${src.name} (${src.repo.replace('https://github.com/', '')})`;
      const lic = src.license_file;
      const paths = [...src.files.map((f) => f.upstream), ...(lic ? [lic.upstream] : [])];
      const up = fetchUpstream(src.repo, paths, tmp);
      if (up.error) {
        console.log(`  ${label}: could not fetch upstream: ${up.error}`);
        continue;
      }
      const base = join(skillDir, src.local);
      const changed = [];
      const gone = [];
      const localMissing = [];
      for (const f of src.files) {
        const u = join(up.dir, f.upstream);
        const l = join(base, f.local);
        if (!existsSync(l)) localMissing.push(f.local);
        else if (!existsSync(u)) gone.push(f.upstream);
        else if (!same(u, l)) changed.push(f.upstream === f.local ? f.local : `${f.upstream} -> ${f.local}`);
      }
      let licenceNote = '';
      if (lic) {
        const u = join(up.dir, lic.upstream);
        const l = join(base, lic.local);
        if (!existsSync(u)) licenceNote = `licence file ${lic.upstream} is gone upstream: read the repo's licence before updating`;
        else if (!same(u, l)) licenceNote = `LICENCE CHANGED: ${lic.upstream} differs from ${src.local}/${lic.local}: read it before updating`;
      }
      const at = `pinned ${short(src.commit)}, upstream ${up.branch || 'HEAD'} ${short(up.head)}`;
      if (!changed.length && !gone.length && !localMissing.length && !licenceNote) {
        const note = up.head === src.commit ? '' : ' (upstream has newer commits, none touching these files)';
        console.log(`  ${label}: unchanged, ${src.files.length} files; ${at}${note}`);
        continue;
      }
      console.log(`  ${label}: ${changed.length + gone.length} of ${src.files.length} files differ; ${at} (new commit ${up.head})`);
      for (const c of changed) console.log(`    changed: ${c}`);
      for (const g of gone) console.log(`    gone upstream: ${g}`);
      for (const m of localMissing) console.log(`    missing locally: ${src.local}/${m}`);
      if (licenceNote) console.log(`    ${licenceNote}`);
    }
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
process.exit(0);
