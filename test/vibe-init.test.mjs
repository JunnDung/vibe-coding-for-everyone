import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

import {
  parseArgs,
  buildCopyPlan,
  executeCopyPlan,
  runDoctor,
} from '../bin/vibe-init.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const CLI_PATH = path.join(REPO_ROOT, 'bin', 'vibe-init.mjs');

function makeTempDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'vibe-coding-test-'));
}

test('CLI --help and list exit cleanly', () => {
  const helpOut = execFileSync(process.execPath, [CLI_PATH, '--help'], {
    encoding: 'utf8',
  });
  assert.match(helpOut, /Vibe Coding for Everyone CLI/);

  const listOut = execFileSync(process.execPath, [CLI_PATH, 'list'], {
    encoding: 'utf8',
  });
  assert.match(listOut, /spec-driven-feature/);
  assert.match(listOut, /pre-ship-security-audit/);
});

test('starter preset creates AGENTS.md, CLAUDE.md, Cursor rule, specs, memory-bank, and skills', () => {
  const tmpDir = makeTempDir();
  try {
    const plan = buildCopyPlan(parseArgs(['init', '--preset', 'starter', '--yes']));
    const res = executeCopyPlan(plan, tmpDir);

    assert.ok(res.created.includes('AGENTS.md'));
    assert.ok(res.created.includes('CLAUDE.md'));
    assert.ok(
      res.created.includes(path.join('.cursor', 'rules', 'project-core.mdc')),
    );
    assert.ok(res.created.includes(path.join('specs', 'constitution.md')));
    assert.ok(res.created.includes(path.join('memory-bank', 'progress.md')));
    assert.ok(
      res.created.includes(
        path.join('.agents', 'skills', 'spec-driven-feature', 'SKILL.md'),
      ),
    );
    assert.ok(
      res.created.includes(
        path.join('.claude', 'skills', 'safe-debug', 'SKILL.md'),
      ),
    );
    assert.equal(fs.existsSync(path.join(tmpDir, 'AGENTS.md')), true);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('existing files are skipped by default and overwritten with --force', () => {
  const tmpDir = makeTempDir();
  try {
    const customContent = '# Custom AGENTS.md\n';
    fs.writeFileSync(path.join(tmpDir, 'AGENTS.md'), customContent, 'utf8');

    const plan = buildCopyPlan(parseArgs(['init', '--preset', 'minimal', '--yes']));
    const first = executeCopyPlan(plan, tmpDir, { force: false });
    assert.ok(first.skipped.includes('AGENTS.md'));
    assert.equal(
      fs.readFileSync(path.join(tmpDir, 'AGENTS.md'), 'utf8'),
      customContent,
    );

    const second = executeCopyPlan(plan, tmpDir, { force: true });
    assert.ok(second.overwritten.includes('AGENTS.md'));
    assert.notEqual(
      fs.readFileSync(path.join(tmpDir, 'AGENTS.md'), 'utf8'),
      customContent,
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('full preset includes GEMINI.md and .mcp.json and dry-run writes nothing', () => {
  const tmpDir = makeTempDir();
  try {
    const plan = buildCopyPlan(parseArgs(['init', '--preset', 'full', '--dry-run']));
    const res = executeCopyPlan(plan, tmpDir, { dryRun: true });
    assert.ok(res.created.includes('GEMINI.md'));
    assert.ok(res.created.includes('.mcp.json'));
    assert.equal(fs.readdirSync(tmpDir).length, 0);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('every SKILL.md has valid YAML frontmatter with name and description', () => {
  const skillsDir = path.join(REPO_ROOT, 'skills');
  const entries = fs
    .readdirSync(skillsDir, { withFileTypes: true })
    .filter((e) => e.isDirectory());

  assert.ok(entries.length >= 6, 'Expected at least 6 skills');

  for (const entry of entries) {
    const skillPath = path.join(skillsDir, entry.name, 'SKILL.md');
    assert.equal(fs.existsSync(skillPath), true, `Missing ${skillPath}`);
    const content = fs.readFileSync(skillPath, 'utf8');
    assert.match(content, /^---\r?\n[\s\S]*?\r?\n---/, `Missing frontmatter in ${skillPath}`);
    assert.match(content, /^name:\s*.+/m, `Missing name in ${skillPath}`);
    assert.match(content, /^description:\s*.+/m, `Missing description in ${skillPath}`);
  }
});

test('doctor passes on a healthy scaffolded workspace and flags secrets or missing .env ignore', () => {
  const tmpDir = makeTempDir();
  try {
    const plan = buildCopyPlan(parseArgs(['init', '--preset', 'full', '--yes']));
    executeCopyPlan(plan, tmpDir);
    fs.writeFileSync(path.join(tmpDir, '.gitignore'), 'node_modules/\n.env\n.env.local\n', 'utf8');

    const healthy = runDoctor(tmpDir);
    assert.equal(healthy.summary.fail, 0, JSON.stringify(healthy.checks));
    assert.ok(healthy.summary.pass >= 6);

    // Inject a fake leaked token into .mcp.json and remove .env from .gitignore
    fs.writeFileSync(path.join(tmpDir, '.gitignore'), 'node_modules/\n', 'utf8');
    fs.writeFileSync(
      path.join(tmpDir, '.mcp.json'),
      JSON.stringify({ mcpServers: { github: { env: { TOKEN: 'ghp_1234567890abcdefghij123456' } } } }),
      'utf8',
    );
    const unhealthy = runDoctor(tmpDir);
    assert.ok(unhealthy.summary.fail >= 2, JSON.stringify(unhealthy.checks));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('all relative markdown links in README, Translations, CONTRIBUTING, docs, and examples resolve to real files', () => {
  const mdFiles = [
    path.join(REPO_ROOT, 'README.md'),
    path.join(REPO_ROOT, 'CONTRIBUTING.md'),
  ];

  const collectMd = (dir) => {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) collectMd(full);
      else if (entry.name.endsWith('.md')) mdFiles.push(full);
    }
  };

  collectMd(path.join(REPO_ROOT, 'docs'));
  collectMd(path.join(REPO_ROOT, 'Translations'));
  collectMd(path.join(REPO_ROOT, 'examples'));

  const linkRegex = /!?\[[^\]]*\]\(([^)]+)\)/g;
  const broken = [];

  for (const file of mdFiles) {
    if (!fs.existsSync(file)) continue;
    const raw = fs.readFileSync(file, 'utf8');
    // Strip fenced code blocks so examples inside code blocks aren't treated as links
    const stripped = raw.replace(/```[\s\S]*?```/g, '');
    let match;
    while ((match = linkRegex.exec(stripped)) !== null) {
      const target = match[1].trim().split(/\s+/)[0];
      if (
        target.startsWith('http://') ||
        target.startsWith('https://') ||
        target.startsWith('mailto:') ||
        target.startsWith('#')
      ) {
        continue;
      }
      const cleanPath = target.split('#')[0];
      if (!cleanPath) continue;
      const resolved = path.resolve(path.dirname(file), cleanPath);
      if (!fs.existsSync(resolved)) {
        broken.push(`${path.relative(REPO_ROOT, file)} -> ${target}`);
      }
    }
  }

  assert.deepEqual(broken, [], `Broken relative links found:\n${broken.join('\n')}`);
});

test('GitHub Pages site, community health files, changelog, and release workflows are present and valid', () => {
  const requiredFiles = [
    'site/index.html',
    'site/favicon.svg',
    'site/social-preview.png',
    'assets/social-preview.png',
    'CHANGELOG.md',
    'CODE_OF_CONDUCT.md',
    'SECURITY.md',
    '.github/dependabot.yml',
    '.github/ISSUE_TEMPLATE/config.yml',
    '.github/ISSUE_TEMPLATE/question.md',
    '.github/workflows/ci.yml',
    '.github/workflows/pages.yml',
    '.github/workflows/release.yml',
  ];

  for (const rel of requiredFiles) {
    assert.equal(
      fs.existsSync(path.join(REPO_ROOT, rel)),
      true,
      `Missing required file: ${rel}`,
    );
  }

  const html = fs.readFileSync(path.join(REPO_ROOT, 'site', 'index.html'), 'utf8');
  assert.match(html, /<!DOCTYPE html>/i);
  assert.match(html, /id="cliOutput"/);
  assert.match(html, /npx github:JunnDung\/vibe-coding-for-everyone/);
  assert.match(html, /langToggle/);
});

