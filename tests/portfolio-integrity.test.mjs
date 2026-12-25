import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const root = process.cwd();
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

test('preserves BinaryBackground canvas and existing color palette tokens', () => {
  const tokens = read('src/styles/tokens.css');
  assert.match(tokens, /--bg-canvas:\s*#060913/);
  assert.match(tokens, /--color-accent:\s*#A77BFF/);
  assert.match(tokens, /--color-accent:\s*#6D28D9/);
  assert.match(tokens, /--color-info:\s*#38BDF8/);

  const binary = read('src/components/BinaryBackground.tsx');
  assert.match(binary, /<canvas/);
  assert.match(binary, /prefers-reduced-motion: reduce/);
  assert.match(binary, /visibilitychange/);
});

test('githubRepos.ts contains strictly private: false repos across all 5 accounts', () => {
  const src = read('src/data/githubRepos.ts');
  const expectedAccounts = [
    'Itisnotme9108',
    'knotiqueoffic-max',
    'bhamardiwalamadhav9108-wq',
    'ekaivasutram',
    'siyaraminfrastructurecrm',
  ];
  for (const acct of expectedAccounts) {
    assert.ok(src.includes(`account: '${acct}'`), `Missing account: ${acct}`);
  }
  assert.equal(/private:\s*true/.test(src), false, 'Private repo flag found!');
  const privateFalseCount = (src.match(/private:\s*false,/g) || []).length;
  assert.equal(privateFalseCount, 13, `Expected 13 public repos, found ${privateFalseCount}`);
  assert.match(src, /No public description provided\./);
});

test('featuredSystems.ts includes all 4 systems with 8 case-study fields and no unverified 12/12 pass claim', () => {
  const src = read('src/data/featuredSystems.ts');
  for (const id of ['marketing-machine', 'sri-crm', 'yourvoice', 'multi-agent-ai-blogging-platform']) {
    assert.ok(src.includes(`id: '${id}'`), `Missing featured system: ${id}`);
  }
  for (const field of [
    'problem:',
    'vision:',
    'personalContribution:',
    'architecture:',
    'stackRationale:',
    'challenges:',
    'validationEvidence:',
    'resultsAndFutureDirection:',
  ]) {
    const count = (src.match(new RegExp(field, 'g')) || []).length;
    assert.ok(count >= 4, `Expected field ${field} on all 4 featured systems, found ${count}`);
  }
  assert.match(src, /Evidence pending/);
  assert.equal(/12\/12 E2E tests passed/i.test(src), false, 'Should not claim unverified 12/12 E2E pass');
});

test('no obvious credentials, API keys, or default passwords exposed in src/', () => {
  const secretPatterns = [
    /AKIA[0-9A-Z]{16}/,
    /AIza[0-9A-Za-z\-_]{35}/,
    /ghp_[0-9A-Za-z]{36}/,
    /sk-[0-9A-Za-z]{20,}/,
    /FTP_PASSWORD\s*[:=]/,
    /password123/i,
  ];
  const walk = (dir) => {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(ts|tsx|css|js|mjs|html)$/.test(entry.name)) {
        const content = fs.readFileSync(full, 'utf8');
        for (const pattern of secretPatterns) {
          assert.equal(pattern.test(content), false, `Potential secret matched ${pattern} in ${full}`);
        }
      }
    }
  };
  walk(path.join(root, 'src'));
});

test('experience timeline includes MADz, Emsuez, and Education without invented credentials', () => {
  const src = read('src/data/portfolioExtensions.ts');
  assert.ok(src.includes("org: 'MADz'"));
  assert.ok(src.includes("org: 'Emsuez'"));
  assert.ok(src.includes("org: 'Education'"));
  assert.match(src, /Details pending/);
});

test('App wires all redesigned sections and Contact includes Email, LinkedIn, GitHub, WhatsApp, Resume', () => {
  const app = read('src/App.tsx');
  for (const tag of [
    '<BinaryBackground',
    '<StickySectionNav',
    '<About',
    '<Work',
    '<RepoLab',
    '<BuildLog',
    '<Research',
    '<VentureLab',
    '<Writing',
    '<Experience',
    '<Contact',
  ]) {
    assert.ok(app.includes(tag), `App.tsx missing ${tag}`);
  }
  const contact = read('src/sections/Contact.tsx');
  for (const label of ['LinkedIn', 'Email', 'WhatsApp', 'GitHub', 'Resume']) {
    assert.ok(contact.includes(label), `Contact.tsx missing ${label}`);
  }
});
