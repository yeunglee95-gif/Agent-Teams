// Tests for the Forge's database store (contract 1.5, renderer 1.6.0), who decides (contract 1.6) and stages (contract 1.7):
// node --test forge.test.mjs. The stages tests build a real git repo in a temp folder; the renderer tests need Playwright and skip without it.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import { boardDocs, assembleBoard, planSync, recordVersions, liveRows, whoDecides, CHUNK_MAX, computeStages, applyStages, stageRules, gitIO } from './forge.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const example = () => JSON.parse(fs.readFileSync(path.join(HERE, 'forge.example.json'), 'utf8'));
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i));

test('boardDocs splits the board into a meta doc and chunks cut by the records themselves, and assembleBoard puts it back exactly', () => {
  const d = example();
  d.decisions = many(200, (i) => ({ date: '2026-11-01', title: `d${i}`, detail: 'x', by: 'jase', memory_ref: `d${i}` }));
  const docs = boardDocs(d);
  assert.ok(docs.has('meta'));
  const ids = docs.get('meta').order.decisions;
  assert.ok(ids.length > 2, 'several chunks');
  for (const id of ids) assert.ok(docs.get(id).items.length <= CHUNK_MAX);
  assert.equal(docs.get('meta').data.asks, undefined, 'records live only in chunks');
  assert.deepEqual(assembleBoard([...docs].map(([id, body]) => ({ id, body }))), d);
});

test('adding a record at the top, the bottom or the middle changes only the chunk it lands in', () => {
  const base = example();
  base.decisions = many(200, (i) => ({ date: '2026-11-01', title: `d${i}`, detail: 'x', by: 'jase', memory_ref: `d${i}` }));
  const before = boardDocs(base);
  const changed = (d) => { const after = boardDocs(d); return [...after].filter(([id, b]) => id !== 'meta' && JSON.stringify(before.get(id)) !== JSON.stringify(b)).map(([id]) => id); };
  const add = (at) => { const d = structuredClone(base); d.decisions.splice(at, 0, { date: '2026-11-25', title: `new at ${at}`, detail: 'x', by: 'jase', memory_ref: 'n' }); return d; };
  for (const at of [0, 200, 100]) assert.ok(changed(add(at)).length <= 2, `a record added at ${at} rewrites at most its own chunk (and a new one if it starts one): ${changed(add(at))}`);
});

test('chunks written by the 1.6.0 layout (numbered, no order in meta) still read back in order', () => {
  const d = example();
  const old = [{ id: 'meta', body: { kind: 'meta', data: (({ asks, decisions, work, ...m }) => m)(d) } },
    { id: 'asks-1', body: { kind: 'chunk', section: 'asks', n: 1, items: d.asks.slice(2) } },
    { id: 'asks-0', body: { kind: 'chunk', section: 'asks', n: 0, items: d.asks.slice(0, 2) } },
    { id: 'work-0', body: { kind: 'chunk', section: 'work', n: 0, items: d.work } },
    { id: 'decisions-0', body: { kind: 'chunk', section: 'decisions', n: 0, items: d.decisions } }];
  assert.deepEqual(assembleBoard(old), d);
});

test('an empty section writes no chunk and reads back as an empty list', () => {
  const d = example(); d.decisions = [];
  const docs = boardDocs(d);
  assert.equal([...docs.keys()].some((k) => k.startsWith('decisions-')), false);
  assert.deepEqual(assembleBoard([...docs].map(([id, body]) => ({ id, body }))).decisions, []);
});

test('first sync loads everything, as creates without a version', () => {
  const plan = planSync(boardDocs(example()), { docs: {} });
  assert.ok(plan.writes.length >= 2);
  for (const w of plan.writes) { assert.equal(w.op, 'set'); assert.equal(w.if_version, undefined); }
});

test('a second sync after recording writes nothing; changing one ask writes only its chunk and meta, pinned to their versions', () => {
  const d = example();
  let state = { docs: {} };
  let plan = planSync(boardDocs(d), state);
  state = recordVersions(state, plan, Object.fromEntries(plan.writes.map((w, i) => [w.id, i + 1])));
  assert.equal(planSync(boardDocs(d), state).writes.length, 0);
  d.asks[0].title = 'Changed title';
  plan = planSync(boardDocs(d), state);
  const ids = plan.writes.map((w) => w.id);
  assert.equal(ids.length, 1);
  assert.ok(ids[0].startsWith('asks-'));
  assert.equal(plan.writes[0].if_version, state.docs[ids[0]].version);
});

test('a chunk that disappears is deleted, pinned; recording the delete drops it from the state', () => {
  const d = example();
  d.work = many(120, (i) => ({ id: `w-${900 + i}`, title: 't', state: 'queued' }));
  let state = { docs: {} };
  let plan = planSync(boardDocs(d), state);
  state = recordVersions(state, plan, Object.fromEntries(plan.writes.map((w) => [w.id, 5])));
  d.work = [];
  plan = planSync(boardDocs(d), state);
  const dels = plan.writes.filter((w) => w.op === 'delete');
  assert.ok(dels.length >= 2 && dels.every((w) => w.id.startsWith('work-') && w.if_version === 5));
  state = recordVersions(state, plan, Object.fromEntries(dels.map((w) => [w.id, 'deleted'])));
  assert.ok(!Object.keys(state.docs).some((k) => k.startsWith('work-')));
});

test('a write left unrecorded stays pending, so the next sync repeats it', () => {
  const d = example();
  const plan = planSync(boardDocs(d), { docs: {} });
  const ids = plan.writes.map((w) => w.id);
  const state = recordVersions({ docs: {} }, plan, { [ids[0]]: 1 });
  assert.deepEqual(planSync(boardDocs(d), state).writes.map((w) => w.id), ids.slice(1));
});

test('the renderer joins the database exactly as forge.mjs does, for the new and the 1.6.0 layout', () => {
  const html = fs.readFileSync(path.join(HERE, 'forge.html'), 'utf8');
  const src = html.slice(html.indexOf("var CHUNKED = ['asks'"), html.indexOf('function loadFromDb('));
  const pageAssemble = new Function(src + '; return assembleBoard;')();
  const d = example();
  d.decisions = many(150, (i) => ({ date: '2026-11-01', title: `d${i}`, detail: 'x', by: 'jase', memory_ref: `d${i}` }));
  const docs = [...boardDocs(d)].map(([id, body]) => ({ id, body })).reverse(); // the store returns them in any order
  assert.deepEqual(pageAssemble(docs), JSON.parse(JSON.stringify(assembleBoard(docs))));
  assert.deepEqual(pageAssemble(docs).decisions.map((x) => x.title), d.decisions.map((x) => x.title));
});

test('rows lists every open ask, open milestone and live work row, and nothing closed or done', () => {
  const d = example();
  const rows = liveRows(d);
  assert.equal(rows.filter((r) => r.startsWith('ask ')).length, d.asks.filter((a) => !a.closed).length);
  assert.equal(rows.filter((r) => r.startsWith('work ')).length, d.work.filter((w) => w.state !== 'done').length);
  assert.ok(!rows.some((r) => r.includes('a-000')), 'a closed ask is left out');
});

test('the renderer draws from the database when the board says store db, and from inline data otherwise', async (t) => {
  let chromium;
  try { ({ chromium } = createRequire(import.meta.url)('playwright')); } catch { t.skip('playwright not installed'); return; }
  const html = fs.readFileSync(path.join(HERE, 'forge.html'), 'utf8');
  const PH = '<script type="application/json" id="forge-data"></script>';
  const d = example();
  const docs = [...boardDocs(d)].map(([id, body]) => ({ id, body }));
  const shell = JSON.stringify({ forge: d.forge, project: { name: d.project.name, store: 'db' } });
  const stub = `<script>window.claude = { use: (n) => Promise.resolve(n === 'db' ? { collection: (c) => ({ onSnapshot: (next) => { setTimeout(() => next({ docs: window.__DOCS.map((x) => ({ id: x.id, exists: true, data: () => x.body, metadata: { fromCache: false } })), metadata: { fromCache: false } }), 20); return () => {}; } }) } : null) }; window.__DOCS = ${JSON.stringify(docs)};</script>`;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'forge-test-'));
  fs.writeFileSync(path.join(dir, 'db.html'), html.replace(PH, stub + PH.replace('></script>', `>${shell}</script>`)));
  fs.writeFileSync(path.join(dir, 'inline.html'), html.replace(PH, PH.replace('></script>', `>${JSON.stringify(d)}</script>`)));
  const b = await chromium.launch();
  try {
    for (const f of ['db.html', 'inline.html']) {
      const p = await b.newPage();
      const errs = []; p.on('pageerror', (e) => errs.push(e.message));
      await p.goto('file://' + path.join(dir, f));
      await p.waitForSelector('#a-001', { timeout: 5000 });
      assert.deepEqual(errs, [], f);
      assert.equal(await p.$$eval('section[aria-labelledby=needs] .ask', (x) => x.length), d.asks.filter((a) => !a.closed).length, f);
      await p.close();
    }
  } finally { await b.close(); }
});

test('who decides: a 1.6 board fails an open decision ask without jase_only, and an older board only warns', () => {
  const d = example();
  delete d.asks[0].jase_only;
  const r16 = whoDecides(d);
  assert.equal(r16.fails.length, 1);
  assert.match(r16.fails[0], /a-001: open decision ask without jase_only/);
  d.forge = '1.5';
  const r15 = whoDecides(d);
  assert.equal(r15.fails.length, 0);
  assert.equal(r15.warns.length, 1);
});

test('who decides: a closed ask, an action and a look need no jase_only; a full one passes', () => {
  const d = example();
  assert.deepEqual(whoDecides(d), { fails: [], warns: [] });
  d.asks.push({ id: 'a-900', title: 'Paste the key', kind: 'action', priority: 'soon', why: 'x', opened: '2026-12-05' });
  d.asks.push({ id: 'a-901', title: 'Old pick', kind: 'decision', priority: 'later', why: 'x', opened: '2026-12-01', closed: { on: '2026-12-02', by: 'jase' } });
  assert.deepEqual(whoDecides(d), { fails: [], warns: [] });
});

test('who decides: an unknown category or an empty because fails like a missing one', () => {
  for (const j of [{ category: 'taste', because: 'x' }, { category: 'red', because: ' ' }]) {
    const d = example(); d.asks[0].jase_only = j;
    assert.equal(whoDecides(d).fails.length, 1, JSON.stringify(j));
  }
});

test('who decides: warns on a long because and on a recommended option that needs no Jase', () => {
  const d = example();
  d.asks[0].jase_only.because = Array.from({ length: 25 }, () => 'word').join(' ') + '.';
  d.asks[0].options.find((o) => o.recommended).needs_jase = false;
  const r = whoDecides(d);
  assert.equal(r.fails.length, 0);
  assert.equal(r.warns.length, 2);
  assert.ok(r.warns.some((w) => /recommended option needs no Jase/.test(w)));
});

test('who decides: jase_only on a board below 1.6 fails with the version to set', () => {
  const d = example(); d.forge = '1.5';
  assert.match(whoDecides(d).fails[0], /needs contract 1.6 or later/);
});

// ---------- stages (contract 1.7) ----------
const HOUR_MS = 3600000;
// A real repo: origin (bare) and a clone with main, a ground branch and feature branches, so ancestry is git's, not a mock.
function fakeRepo() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'forge-stages-'));
  const git = (cwd, ...a) => {
    const r = spawnSync('git', ['-c', 'commit.gpgsign=false', '-c', 'push.negotiate=false', '-c', 'user.name=t', '-c', 'user.email=t@t', ...a], { cwd, encoding: 'utf8' });
    if (r.status) throw new Error(`git ${a.join(' ')}: ${r.stderr}`);
    return r.stdout.trim();
  };
  git(root, 'init', '-q', '--bare', '-b', 'main', 'origin.git');
  const w = path.join(root, 'work');
  git(root, 'init', '-q', '-b', 'main', w);
  git(w, 'remote', 'add', 'origin', path.join(root, 'origin.git'));
  const commit = (m) => { fs.writeFileSync(path.join(w, 'f.txt'), m); git(w, 'add', '.'); git(w, 'commit', '-q', '-m', m); return git(w, 'rev-parse', 'HEAD'); };
  const branch = (name, from, msg) => { git(w, 'checkout', '-q', '-b', name, from); const sha = commit(msg); git(w, 'checkout', '-q', 'main'); return sha; };
  const merge = (into, name) => { git(w, 'checkout', '-q', into); git(w, 'merge', '-q', '--no-ff', '-m', `merge ${name}`, name); const sha = git(w, 'rev-parse', 'HEAD'); git(w, 'checkout', '-q', 'main'); return sha; };
  commit('init');
  const shipped = branch('feat/shipped', 'main', 'shipped');
  merge('main', 'feat/shipped');
  const deployed = git(w, 'rev-parse', 'main'); // the deploy ran here
  branch('feat/merged', 'main', 'merged after the deploy');
  const mergedSha = merge('main', 'feat/merged');
  git(w, 'branch', 'm2/integrate-a', 'main');
  branch('feat/ground', 'main', 'in the ground');
  merge('m2/integrate-a', 'feat/ground');
  branch('feat/review', 'main', 'waiting for review');
  git(w, 'push', '-q', 'origin', 'main', 'm2/integrate-a', 'feat/shipped', 'feat/merged', 'feat/ground', 'feat/review');
  return { root, dir: w, deployed, shipped, mergedSha };
}

function stageBoard() {
  const d = example();
  d.forge = '1.7';
  d.project.grounds = ['m2/integrate-*'];
  d.project.deploy = { workflow: 'deploy.yml', branch: 'main' };
  for (const w of d.work) { delete w.merge_ref; delete w.stage; delete w.stage_checked; delete w.stage_note; }
  const set = (id, ref) => { d.work.find((w) => w.id === id).merge_ref = ref; };
  set('w-002', 'feat/review'); set('w-003', 'feat/ground'); set('w-005', 'feat/merged'); set('w-007', 'feat/no-such-branch');
  return d;
}
const ghStub = (repo, calls = []) => (args) => {
  calls.push(args.join(' '));
  if (/\/actions\/workflows\/deploy\.yml\/runs\?branch=main&status=success&per_page=1$/.test(args[1])) return { ok: true, code: 0, out: JSON.stringify({ workflow_runs: [{ head_sha: repo.deployed, run_number: 12, created_at: '2026-12-11T10:00:00Z' }] }), err: '' };
  if (/\/pulls\?head=.*feat\/review/.test(args[1])) return { ok: true, code: 0, out: JSON.stringify([{ number: 41 }]), err: '' };
  if (/\/pulls\?/.test(args[1])) return { ok: true, code: 0, out: '[]', err: '' };
  return { ok: false, code: 1, out: '', err: 'unexpected call' };
};

test('stages: a real repo puts each row in the stage git and the deploy run prove', () => {
  const repo = fakeRepo();
  const d = stageBoard();
  d.work.find((w) => w.id === 'w-001').merge_ref = repo.shipped; // a done row, by commit SHA
  d.work.find((w) => w.id === 'w-001').stage = 'on-main'; // last checked before the deploy
  const calls = [];
  const res = computeStages(d, { ...gitIO(repo.dir), gh: ghStub(repo, calls) });
  const st = (id) => res.get(id);
  assert.equal(st('w-001').stage, 'live');
  assert.equal(st('w-005').stage, 'on-main', 'merged after the deployed commit');
  assert.match(st('w-005').note, /not in the newest deploy\.yml run/);
  assert.equal(st('w-003').stage, 'in-ground');
  assert.match(st('w-003').note, /m2\/integrate-a/);
  assert.equal(st('w-002').stage, 'in-review');
  assert.match(st('w-002').note, /PR #41 open/);
  assert.equal(st('w-007').stage, 'unknown');
  assert.match(st('w-007').note, /not found/);
  assert.equal(st('w-004').stage, 'building', 'running work with no merge_ref');
  assert.equal(res.has('w-006'), false, 'queued work with no merge_ref gets no stage');
  assert.equal(res.has('w-011'), false, 'a done row with no merge_ref is left alone');
  assert.ok(calls.some((c) => c === 'api repos/yeunglee95-gif/example-app/actions/workflows/deploy.yml/runs?branch=main&status=success&per_page=1'), calls.join('\n'));
});

test('stages: without gh, without deploy config or without the network it never upgrades on assumption', () => {
  const repo = fakeRepo();
  const noGh = () => ({ ok: false, code: -1, out: '', err: 'gh not found' });
  let d = stageBoard(); d.work.find((w) => w.id === 'w-001').merge_ref = repo.shipped;
  let res = computeStages(d, { ...gitIO(repo.dir), gh: noGh });
  assert.equal(res.get('w-001').stage, 'on-main');
  assert.match(res.get('w-001').note, /gh not found/);
  assert.equal(res.get('w-002').stage, 'in-review', 'git alone proves in-review');
  d = stageBoard(); d.work.find((w) => w.id === 'w-001').merge_ref = repo.shipped; delete d.project.deploy;
  res = computeStages(d, { ...gitIO(repo.dir), gh: ghStub(repo) });
  assert.equal(res.get('w-001').stage, 'on-main');
  assert.match(res.get('w-001').note, /no project\.deploy/);
  spawnSync('git', ['remote', 'set-url', 'origin', path.join(repo.root, 'gone.git')], { cwd: repo.dir });
  d = stageBoard();
  res = computeStages(d, { ...gitIO(repo.dir), gh: ghStub(repo) });
  for (const id of ['w-002', 'w-003', 'w-005']) { assert.equal(res.get(id).stage, 'unknown', id); assert.match(res.get(id).note, /could not fetch/); }
  assert.equal(res.get('w-004').stage, 'building', 'a row with no merge_ref needs no network');
});

test('stages: work not started loses a building stage an older run wrote, and done work from before stages is left alone', () => {
  const d = stageBoard();
  const q = d.work.find((w) => w.id === 'w-006');
  Object.assign(q, { stage: 'building', stage_checked: '2026-12-12T09:00:00+08:00' });
  d.work.push({ id: 'w-900', title: 'Shipped in October', state: 'done', band: 'pipeline' });
  const res = computeStages(d, { git: () => ({ ok: false, err: 'no network' }), gh: () => ({ ok: false, err: 'no gh' }) }, { fetch: false });
  assert.equal(res.get('w-006').stage, null);
  assert.equal(res.has('w-900'), false);
  applyStages(d, res, Date.parse('2026-12-12T10:00:00+08:00'));
  assert.equal('stage' in q, false); assert.equal('stage_checked' in q, false);
});

test('stages: applyStages writes stage, stage_checked and stage_note, and a rerun the same day changes nothing', () => {
  const d = stageBoard();
  const res = new Map([['w-002', { stage: 'in-review', note: 'PR #41 open' }], ['w-006', { stage: 'building' }]]);
  const t0 = Date.parse('2026-12-12T09:00:00+08:00');
  assert.deepEqual(applyStages(d, res, t0).sort(), ['w-002', 'w-006']);
  const w2 = d.work.find((w) => w.id === 'w-002');
  assert.equal(w2.stage, 'in-review'); assert.equal(w2.stage_note, 'PR #41 open'); assert.equal(w2.stage_checked, '2026-12-12T09:00:00+08:00');
  assert.deepEqual(applyStages(d, res, t0 + 3 * HOUR_MS), []);
  assert.deepEqual(applyStages(d, res, t0 + 25 * HOUR_MS), ['w-002'], 'a row with a merge_ref is restamped after a day; a building row is not');
  assert.deepEqual(applyStages(d, new Map([['w-002', { stage: 'in-ground', note: 'in m2/integrate-a' }]]), t0 + 26 * HOUR_MS), ['w-002']);
});

test('stages: a stage change makes sync rewrite only the chunk holding that row', () => {
  const d = stageBoard();
  d.work = d.work.concat(many(200, (i) => ({ id: `w-${300 + i}`, title: `t${i}`, state: 'queued', band: 'pipeline' })));
  applyStages(d, new Map(d.work.map((w) => [w.id, { stage: 'building' }])), Date.parse('2026-12-12T09:00:00+08:00'));
  let state = { docs: {} };
  let plan = planSync(boardDocs(d), state);
  state = recordVersions(state, plan, Object.fromEntries(plan.writes.map((w) => [w.id, 1])));
  const target = d.work.find((w) => w.id === 'w-350');
  target.merge_ref = 'feat/x';
  applyStages(d, new Map([['w-350', { stage: 'in-review' }]]), Date.parse('2026-12-12T10:00:00+08:00'));
  plan = planSync(boardDocs(d), state);
  assert.equal(plan.writes.length, 1);
  assert.ok(plan.writes[0].id.startsWith('work-'));
  assert.ok(plan.writes[0].body.items.some((w) => w.id === 'w-350'));
});

test('stages check: a done row on a proven non-live stage fails; unknown or missing warns; a stale check warns', () => {
  const now = Date.parse('2026-12-12T09:00:00+08:00');
  const d = stageBoard();
  const done = d.work.find((w) => w.id === 'w-001');
  Object.assign(done, { merge_ref: 'feat/a', stage: 'in-ground', stage_checked: '2026-12-12T08:00:00+08:00' });
  let r = stageRules(d, now);
  assert.equal(r.fails.length, 1);
  assert.match(r.fails[0], /w-001: done but its stage is in-ground/);
  done.stage = 'live';
  r = stageRules(d, now);
  assert.equal(r.fails.length, 0);
  assert.ok(r.warns.some((w) => /done row\(s\) without a proven stage/.test(w)), 'other done rows have no stage');
  for (const w of d.work) if (w.state === 'done') Object.assign(w, { merge_ref: w.merge_ref || 'feat/z', stage: 'live', stage_checked: '2026-12-12T08:00:00+08:00' });
  Object.assign(d.work.find((w) => w.id === 'w-002'), { merge_ref: 'feat/review', stage: 'in-review', stage_checked: '2026-12-01T08:00:00+08:00' });
  r = stageRules(d, now);
  assert.deepEqual(r.fails, []);
  assert.equal(r.warns.length, 1);
  assert.match(r.warns[0], /w-002.*older than 7 days/);
  done.stage = 'unknown';
  assert.ok(stageRules(d, now).warns.some((w) => /w-001/.test(w)));
});

test('stages check: a board below 1.7 fails on a stage field and is otherwise untouched; a hand-written stage fails', () => {
  const d = example(); d.forge = '1.6';
  for (const w of d.work) { delete w.merge_ref; delete w.stage; delete w.stage_checked; delete w.stage_note; }
  delete d.project.grounds; delete d.project.deploy;
  assert.deepEqual(stageRules(d), { fails: [], warns: [] });
  d.work[1].merge_ref = 'feat/a';
  assert.match(stageRules(d).fails[0], /needs contract 1.7 or later; set forge to "1.7"/);
  const e = stageBoard();
  e.work.find((w) => w.id === 'w-005').stage = 'live';
  assert.ok(stageRules(e).fails.some((f) => /w-005.*stage_checked/.test(f)), 'a stage without stage_checked was not written by stages');
});

test('the renderer splits the board into pages and draws a 1.7 board\'s work as a kanban, for embedded and database boards', async (t) => {
  let chromium;
  try { ({ chromium } = createRequire(import.meta.url)('playwright')); } catch { t.skip('playwright not installed'); return; }
  const html = fs.readFileSync(path.join(HERE, 'forge.html'), 'utf8');
  const PH = '<script type="application/json" id="forge-data"></script>';
  const d = example();
  assert.equal(d.forge, '1.7');
  // Both cases from OS Flow's board: done rows from before stages, and queued rows (one still carrying a 1.7.0 building stage).
  for (let i = 0; i < 3; i++) d.work.push({ id: `w-90${i}`, title: `Old done ${i}`, state: 'done', band: 'pipeline' });
  d.work.find((w) => w.id === 'w-006').stage = 'building';
  const want = (w) => w.merge_ref ? (w.stage || 'unknown') : w.state === 'done' ? (w.stage || 'done-before') : (w.state === 'running' || w.state === 'needs-you') ? 'building' : 'not-started';
  const docs = [...boardDocs(d)].map(([id, body]) => ({ id, body }));
  const shell = JSON.stringify({ forge: d.forge, project: { name: d.project.name, store: 'db' } });
  const stub = `<script>window.claude = { use: (n) => Promise.resolve(n === 'db' ? { collection: (c) => ({ onSnapshot: (next) => { setTimeout(() => next({ docs: window.__DOCS.map((x) => ({ id: x.id, exists: true, data: () => x.body, metadata: { fromCache: false } })), metadata: { fromCache: false } }), 20); return () => {}; } }) } : null) }; window.__DOCS = ${JSON.stringify(docs)};</script>`;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'forge-kanban-'));
  fs.writeFileSync(path.join(dir, 'db.html'), html.replace(PH, stub + PH.replace('></script>', `>${shell}</script>`)));
  fs.writeFileSync(path.join(dir, 'inline.html'), html.replace(PH, PH.replace('></script>', `>${JSON.stringify(d)}</script>`)));
  const b = await chromium.launch();
  try {
    for (const f of ['inline.html', 'db.html']) {
      for (const width of [1280, 390]) {
        const p = await b.newPage({ viewport: { width, height: 900 } });
        const errs = []; p.on('pageerror', (e) => errs.push(e.message));
        await p.goto('file://' + path.join(dir, f));
        await p.waitForSelector('.tabs', { timeout: 5000 });
        assert.deepEqual(await p.$$eval('.tabs a', (as) => as.map((a) => a.dataset.page)), ['needs-you', 'work', 'team', 'milestones', 'decisions'].concat((d.glossary || []).length ? ['words'] : []));
        assert.equal(await p.$eval('.tabs a[aria-current="page"]', (a) => a.dataset.page), 'needs-you', `${f}: Needs you opens first`);
        assert.equal(await p.isVisible('#needs'), true);
        assert.equal(await p.isVisible('#st'), false, `${f}: one page at a time`);
        await p.click('.tabs a[data-page="work"]');
        assert.equal(await p.isVisible('#needs'), false);
        assert.equal(new URL(p.url()).hash, '#work', `${f}: the URL remembers the page`);
        assert.equal(await p.$('table.state'), null, `${f}: the kanban replaces the list`);
        const cols = await p.$$eval('.kanban .kcol', (cs) => cs.map((c) => ({ stage: c.dataset.stage, ids: [...c.querySelectorAll('.kcard')].map((k) => k.dataset.id) })));
        assert.deepEqual(cols.map((c) => c.stage), ['building', 'in-review', 'in-ground', 'on-main', 'live', 'unknown']);
        for (const c of cols) for (const id of c.ids) assert.equal(want(d.work.find((w) => w.id === id)), c.stage, `${f}: ${id} in ${c.stage}`);
        const folds = await p.$$eval('.kfold', (fs) => Object.fromEntries(fs.map((x) => [x.dataset.group, [...x.querySelectorAll('li')].map((l) => l.dataset.id)])));
        for (const [g, ids] of Object.entries(folds)) for (const id of ids) assert.equal(want(d.work.find((w) => w.id === id)), g, `${f}: ${id} folds under ${g}`);
        assert.deepEqual(folds['done-before'], ['w-900', 'w-901', 'w-902'], `${f}: done before stages folds`);
        assert.ok(folds['not-started'].includes('w-006'), `${f}: a queued row with a 1.7.0 building stage is not started`);
        assert.equal(await p.isVisible('.kfold[data-group="done-before"] li'), false, `${f}: the folds start closed`);
        assert.equal(cols.find((c) => c.stage === 'building').ids.every((id) => ['running', 'needs-you'].includes(d.work.find((w) => w.id === id).state)), true, `${f}: Building holds running work only`);
        const tagged = await p.$$eval('.kcard', (ks) => ks.filter((k) => k.textContent.includes('Marked done, not live')).map((k) => k.dataset.id));
        for (const id of tagged) assert.ok(['building', 'in-review', 'in-ground', 'on-main'].includes(d.work.find((w) => w.id === id).stage), `${f}: ${id} tagged only on a proven stage`);
        assert.equal(cols.reduce((n, c) => n + c.ids.length, 0) + Object.values(folds).flat().length, d.work.length, `${f}: every row is a card or in a fold`);
        for (const s of ['in-review', 'in-ground', 'on-main', 'live', 'unknown']) assert.ok(cols.find((c) => c.stage === s).ids.length, `${f}: the example fills ${s}`);
        const over = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        assert.ok(over <= 0, `${f} at ${width}px: no sideways scroll (${over}px)`);
        await p.reload();
        await p.waitForSelector('.tabs', { timeout: 5000 });
        assert.equal(await p.isVisible('#st'), true, `${f}: a reload stays on the page`);
        await p.click('.tabs a[data-page="decisions"]');
        assert.equal(await p.isVisible('#dec'), true);
        if (d.asks.some((a) => !a.closed)) {
          const id = d.asks.find((a) => !a.closed).id;
          await p.evaluate((h) => { location.hash = h; }, id);
          await p.waitForFunction((h) => { const t = document.getElementById(h); return t && t.offsetParent !== null; }, id, { timeout: 2000 });
        }
        assert.deepEqual(errs, [], f);
        await p.close();
      }
    }
    const old = example(); old.forge = '1.6';
    for (const w of old.work) { delete w.merge_ref; delete w.stage; delete w.stage_checked; delete w.stage_note; }
    delete old.project.grounds; delete old.project.deploy;
    fs.writeFileSync(path.join(dir, 'old.html'), html.replace(PH, PH.replace('></script>', `>${JSON.stringify(old)}</script>`)));
    const p = await b.newPage();
    await p.goto('file://' + path.join(dir, 'old.html') + '#work');
    await p.waitForSelector('#st', { state: 'visible', timeout: 5000 });
    assert.equal(await p.$eval('.tabs a[data-page="work"]', (a) => a.textContent), 'State table');
    assert.equal(await p.isVisible('table.state'), true, 'a board below 1.7 keeps the state table');
    assert.equal(await p.$('.kanban'), null);
    await p.close();
  } finally { await b.close(); }
});
