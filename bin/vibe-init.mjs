#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

const PKG = JSON.parse(
  fs.readFileSync(path.join(REPO_ROOT, 'package.json'), 'utf8'),
);

const SKILL_NAMES = [
  'spec-driven-feature',
  'test-first-tdd',
  'safe-debug',
  'pr-review',
  'pre-ship-security-audit',
  'memory-bank-sync',
];

const SECRET_PATTERNS = [
  { label: 'OpenAI/Anthropic key', regex: /\bsk-[a-zA-Z0-9_-]{16,}\b/ },
  { label: 'GitHub PAT', regex: /\bgh[pousr]_[a-zA-Z0-9]{20,}\b/ },
  { label: 'Supabase access token', regex: /\bsbp_[a-zA-Z0-9]{20,}\b/ },
  { label: 'AWS access key', regex: /\bAKIA[0-9A-Z]{16}\b/ },
  { label: 'Google API key', regex: /\bAIza[0-9A-Za-z_-]{30,}\b/ },
];

const MEMORY_BANK_FILES = [
  'product-requirements.md',
  'tech-stack.md',
  'implementation-plan.md',
  'progress.md',
  'architecture.md',
  'decisions.md',
];

const SPEC_FILES = [
  'constitution.md',
  'feature-spec.md',
  'plan.md',
  'tasks.md',
];

export function parseArgs(argv) {
  const args = {
    command: 'init',
    preset: null,
    dir: process.cwd(),
    agents: null,
    specs: null,
    memory: null,
    skills: null,
    mcp: false,
    yes: false,
    force: false,
    dryRun: false,
    help: false,
    version: false,
  };

  let positionalSet = false;
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === '-h' || token === '--help' || token === 'help') {
      args.help = true;
    } else if (token === '-v' || token === '--version') {
      args.version = true;
    } else if (token === 'list' && !positionalSet) {
      args.command = 'list';
      positionalSet = true;
    } else if (token === 'doctor' && !positionalSet) {
      args.command = 'doctor';
      positionalSet = true;
    } else if (token === 'init' && !positionalSet) {
      args.command = 'init';
      positionalSet = true;
    } else if (token === '--preset' && argv[i + 1]) {
      args.preset = argv[++i].toLowerCase();
    } else if (token.startsWith('--preset=')) {
      args.preset = token.split('=')[1].toLowerCase();
    } else if (token === '--dir' && argv[i + 1]) {
      args.dir = path.resolve(argv[++i]);
    } else if (token.startsWith('--dir=')) {
      args.dir = path.resolve(token.split('=')[1]);
    } else if (token === '--agents' && argv[i + 1]) {
      args.agents = argv[++i]
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);
    } else if (token.startsWith('--agents=')) {
      args.agents = token
        .split('=')[1]
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);
    } else if (token === '--specs') {
      args.specs = true;
    } else if (token === '--no-specs') {
      args.specs = false;
    } else if (token === '--memory') {
      args.memory = true;
    } else if (token === '--no-memory') {
      args.memory = false;
    } else if (token === '--skills') {
      args.skills = true;
    } else if (token === '--no-skills') {
      args.skills = false;
    } else if (token === '--mcp') {
      args.mcp = true;
    } else if (token === '-y' || token === '--yes') {
      args.yes = true;
    } else if (token === '--force') {
      args.force = true;
    } else if (token === '--dry-run') {
      args.dryRun = true;
    } else if (!token.startsWith('-') && !positionalSet) {
      args.command = token;
      positionalSet = true;
    }
  }

  return args;
}

export function buildCopyPlan(options) {
  const preset = options.preset || 'starter';
  const validPresets = new Set(['minimal', 'starter', 'full']);
  if (!validPresets.has(preset)) {
    throw new Error(
      `Unknown preset "${preset}". Available presets: minimal, starter, full.`,
    );
  }

  const defaultAgentsByPreset = {
    minimal: ['codex'],
    starter: ['claude', 'codex', 'cursor', 'opencode'],
    full: ['claude', 'codex', 'cursor', 'gemini', 'opencode'],
  };

  const agents = new Set(
    options.agents && options.agents.length > 0
      ? options.agents
      : defaultAgentsByPreset[preset],
  );

  const includeSpecs =
    options.specs !== null ? options.specs : true;
  const includeMemory =
    options.memory !== null ? options.memory : true;
  const includeSkills =
    options.skills !== null ? options.skills : preset !== 'minimal';
  const includeMcp = options.mcp || preset === 'full';

  const plan = [];
  const seenDest = new Set();

  const addFile = (srcRel, destRel) => {
    if (seenDest.has(destRel)) return;
    seenDest.add(destRel);
    plan.push({
      src: path.join(REPO_ROOT, srcRel),
      destRel,
    });
  };

  // Universal AGENTS.md is always included
  addFile('templates/agents/AGENTS.md', 'AGENTS.md');

  if (agents.has('claude')) {
    addFile('templates/agents/CLAUDE.md', 'CLAUDE.md');
  }
  if (agents.has('gemini')) {
    addFile('templates/agents/GEMINI.md', 'GEMINI.md');
  }
  if (agents.has('cursor')) {
    addFile(
      'templates/cursor/project-core.mdc',
      path.join('.cursor', 'rules', 'project-core.mdc'),
    );
  }

  if (includeSpecs) {
    const specList =
      preset === 'minimal' && options.specs === null
        ? ['feature-spec.md']
        : SPEC_FILES;
    for (const file of specList) {
      addFile(path.join('templates', 'specs', file), path.join('specs', file));
    }
  }

  if (includeMemory) {
    const memList =
      preset === 'minimal' && options.memory === null
        ? ['progress.md']
        : MEMORY_BANK_FILES;
    for (const file of memList) {
      addFile(
        path.join('templates', 'memory-bank', file),
        path.join('memory-bank', file),
      );
    }
  }

  if (includeSkills) {
    for (const skill of SKILL_NAMES) {
      addFile(
        path.join('skills', skill, 'SKILL.md'),
        path.join('.agents', 'skills', skill, 'SKILL.md'),
      );
      if (preset === 'full' || agents.has('claude')) {
        addFile(
          path.join('skills', skill, 'SKILL.md'),
          path.join('.claude', 'skills', skill, 'SKILL.md'),
        );
      }
    }
  }

  if (includeMcp) {
    addFile('templates/mcp/mcp.json', '.mcp.json');
  }

  return plan;
}

export function executeCopyPlan(plan, targetDir, { force = false, dryRun = false } = {}) {
  const results = {
    created: [],
    overwritten: [],
    skipped: [],
  };

  for (const item of plan) {
    if (!fs.existsSync(item.src)) {
      throw new Error(`Missing source template: ${item.src}`);
    }
    const destAbs = path.join(targetDir, item.destRel);
    const exists = fs.existsSync(destAbs);

    if (exists && !force) {
      results.skipped.push(item.destRel);
      continue;
    }

    if (!dryRun) {
      fs.mkdirSync(path.dirname(destAbs), { recursive: true });
      fs.copyFileSync(item.src, destAbs);
    }

    if (exists) {
      results.overwritten.push(item.destRel);
    } else {
      results.created.push(item.destRel);
    }
  }

  return results;
}

export function runDoctor(targetDir) {
  const checks = [];
  const add = (status, label, detail) => checks.push({ status, label, detail });

  // 1. Root AGENTS.md & context bloat check
  const agentsPath = path.join(targetDir, 'AGENTS.md');
  if (fs.existsSync(agentsPath)) {
    const lines = fs.readFileSync(agentsPath, 'utf8').split(/\r?\n/).length;
    if (lines <= 200) {
      add('pass', 'AGENTS.md', `Found (${lines} lines — lean & token-efficient)`);
    } else {
      add(
        'warn',
        'AGENTS.md',
        `Found (${lines} lines — consider trimming below 150–200 lines to avoid context bloat)`,
      );
    }
  } else {
    add('fail', 'AGENTS.md', 'Missing — run `vibe-init init --yes` to scaffold');
  }

  // 2. Tool-specific entry points
  const wrappers = [];
  if (fs.existsSync(path.join(targetDir, 'CLAUDE.md'))) wrappers.push('CLAUDE.md');
  if (fs.existsSync(path.join(targetDir, 'GEMINI.md'))) wrappers.push('GEMINI.md');
  if (fs.existsSync(path.join(targetDir, '.cursor', 'rules'))) wrappers.push('.cursor/rules/');
  if (wrappers.length > 0) {
    add('pass', 'Agent entry files', `Detected: ${wrappers.join(', ')}`);
  } else {
    add('warn', 'Agent entry files', 'No CLAUDE.md, GEMINI.md, or .cursor/rules/ detected (optional if using AGENTS.md only)');
  }

  // 3. SDD specs/
  const specsDir = path.join(targetDir, 'specs');
  if (fs.existsSync(specsDir) && fs.statSync(specsDir).isDirectory()) {
    const mdCount = fs.readdirSync(specsDir).filter((f) => f.endsWith('.md')).length;
    add('pass', 'Spec-Driven Development (specs/)', `Found ${mdCount} spec markdown file(s)`);
  } else {
    add('warn', 'Spec-Driven Development (specs/)', 'Not found — add specs/feature-spec.md before multi-file features');
  }

  // 4. Memory Bank
  const progressPath = path.join(targetDir, 'memory-bank', 'progress.md');
  if (fs.existsSync(progressPath)) {
    add('pass', 'Memory Bank', 'Found memory-bank/progress.md for session handoffs');
  } else {
    add('warn', 'Memory Bank', 'Missing memory-bank/progress.md — helps agents resume after /clear');
  }

  // 5. Portable Agent Skills
  const skillDirs = [
    path.join(targetDir, '.agents', 'skills'),
    path.join(targetDir, '.claude', 'skills'),
  ].filter((d) => fs.existsSync(d) && fs.statSync(d).isDirectory());

  if (skillDirs.length === 0) {
    add('warn', 'Portable Skills (SKILL.md)', 'No .agents/skills/ or .claude/skills/ directory found');
  } else {
    let validCount = 0;
    const invalid = [];
    for (const base of skillDirs) {
      for (const entry of fs.readdirSync(base, { withFileTypes: true })) {
        if (!entry.isDirectory()) continue;
        const skillFile = path.join(base, entry.name, 'SKILL.md');
        if (!fs.existsSync(skillFile)) continue;
        const raw = fs.readFileSync(skillFile, 'utf8');
        const hasFrontmatter = /^---\r?\n[\s\S]*?\r?\n---/.test(raw);
        const hasName = /^name:\s*.+/m.test(raw);
        const hasDesc = /^description:\s*.+/m.test(raw);
        if (hasFrontmatter && hasName && hasDesc) {
          validCount += 1;
        } else {
          invalid.push(path.relative(targetDir, skillFile));
        }
      }
    }
    if (invalid.length > 0) {
      add('fail', 'Portable Skills (SKILL.md)', `Invalid frontmatter in: ${invalid.join(', ')}`);
    } else {
      add('pass', 'Portable Skills (SKILL.md)', `Verified ${validCount} valid SKILL.md file(s)`);
    }
  }

  // 6. .gitignore & .env protection
  const gitignorePath = path.join(targetDir, '.gitignore');
  if (!fs.existsSync(gitignorePath)) {
    add('warn', '.gitignore (.env safety)', 'No .gitignore found — ensure .env and .env.local are ignored before committing');
  } else {
    const content = fs.readFileSync(gitignorePath, 'utf8');
    const ignoresEnv = /^\s*\.env(\*|\.local)?\s*$/m.test(content);
    if (ignoresEnv) {
      add('pass', '.gitignore (.env safety)', 'Excludes .env files from Git');
    } else {
      add('fail', '.gitignore (.env safety)', '.gitignore does not exclude .env — add `.env` and `.env.local` immediately');
    }
  }

  // 7. MCP config secret scan
  const mcpCandidates = [
    path.join(targetDir, '.mcp.json'),
    path.join(targetDir, '.cursor', 'mcp.json'),
  ].filter((p) => fs.existsSync(p));

  if (mcpCandidates.length > 0) {
    const leaks = [];
    for (const file of mcpCandidates) {
      const text = fs.readFileSync(file, 'utf8');
      for (const { label, regex } of SECRET_PATTERNS) {
        if (regex.test(text)) {
          leaks.push(`${path.relative(targetDir, file)} (${label})`);
        }
      }
    }
    if (leaks.length > 0) {
      add('fail', 'MCP secret scan', `Hardcoded secret detected in ${leaks.join(', ')} — use \${ENV_VAR} instead`);
    } else {
      add('pass', 'MCP secret scan', `Checked ${mcpCandidates.length} MCP config file(s) — zero hardcoded secrets`);
    }
  }

  const summary = {
    pass: checks.filter((c) => c.status === 'pass').length,
    warn: checks.filter((c) => c.status === 'warn').length,
    fail: checks.filter((c) => c.status === 'fail').length,
  };

  return { targetDir, checks, summary };
}

function printHelp() {
  console.log(`
Vibe Coding for Everyone CLI (v${PKG.version})
Scaffold and audit AGENTS.md, CLAUDE.md, Cursor rules, Specs (SDD), Memory Bank, and portable SKILL.md skills.

Usage:
  npx github:JunnDung/vibe-coding-for-everyone [command] [options]
  vibe-init [command] [options]

Commands:
  init                Scaffold AI coding workspace files (default)
  doctor              Audit a repository's AI-readiness, context hygiene, and secret safety
  list                List available presets, templates, and portable skills
  help                Show this help message

Options:
  --preset <name>     Preset: minimal | starter (default) | full
  --agents <list>     Comma-separated: claude,codex,cursor,gemini,opencode
  --dir <path>        Target directory (default: current working directory)
  --specs / --no-specs      Include or skip specs/ (SDD templates)
  --memory / --no-memory    Include or skip memory-bank/ templates
  --skills / --no-skills    Include or skip portable SKILL.md skills
  --mcp               Include starter .mcp.json config
  -y, --yes           Skip interactive prompts
  --force             Overwrite existing files (default: keep existing files safe)
  --dry-run           Preview files without writing to disk
  -v, --version       Print version
  -h, --help          Show help

Examples:
  npx github:JunnDung/vibe-coding-for-everyone init --yes
  npx github:JunnDung/vibe-coding-for-everyone doctor
  npx github:JunnDung/vibe-coding-for-everyone init --preset full --dir ./my-app
  npx github:JunnDung/vibe-coding-for-everyone init --agents claude,cursor --mcp --dry-run
`);
}

function printList() {
  console.log(`
Presets:
  minimal   AGENTS.md, specs/feature-spec.md, memory-bank/progress.md
  starter   AGENTS.md, CLAUDE.md, .cursor/rules/project-core.mdc, specs/*, memory-bank/*, skills/*
  full      starter + GEMINI.md + .mcp.json

Supported Agents (--agents):
  claude, codex, cursor, gemini, opencode

Portable Agent Skills (SKILL.md):
${SKILL_NAMES.map((s) => `  - ${s}`).join('\n')}
`);
}

async function promptInteractive(args) {
  const rl = readline.createInterface({ input, output });
  try {
    console.log('\n🚀 Vibe Coding for Everyone — Workspace Scaffolder\n');
    console.log('Choose a preset:');
    console.log('  1) starter  — AGENTS.md + CLAUDE.md + Cursor rules + Specs + Memory Bank + Skills (Recommended)');
    console.log('  2) full     — starter + GEMINI.md + .mcp.json');
    console.log('  3) minimal  — AGENTS.md + feature-spec.md + progress.md\n');

    const choice = (await rl.question('Preset [1/2/3] (default 1): ')).trim();
    const map = { '1': 'starter', '2': 'full', '3': 'minimal', '': 'starter' };
    args.preset = map[choice] || choice.toLowerCase();

    const dirAnswer = (
      await rl.question(`Target directory (default ${args.dir}): `)
    ).trim();
    if (dirAnswer) {
      args.dir = path.resolve(dirAnswer);
    }

    if (args.preset === 'starter') {
      const mcpAnswer = (
        await rl.question('Include starter .mcp.json config? [y/N]: ')
      )
        .trim()
        .toLowerCase();
      if (mcpAnswer === 'y' || mcpAnswer === 'yes') {
        args.mcp = true;
      }
    }
  } finally {
    rl.close();
  }
}

export async function runCli(argv = process.argv.slice(2)) {
  const args = parseArgs(argv);

  if (args.help) {
    printHelp();
    return 0;
  }
  if (args.version) {
    console.log(PKG.version);
    return 0;
  }
  if (args.command === 'list') {
    printList();
    return 0;
  }
  if (args.command === 'doctor') {
    const report = runDoctor(args.dir);
    const icons = { pass: 'PASS', warn: 'WARN', fail: 'FAIL' };
    console.log(`\nVibe Coding Doctor — Workspace Health Check (${report.targetDir})\n`);
    for (const check of report.checks) {
      console.log(`  [${icons[check.status]}] ${check.label}: ${check.detail}`);
    }
    console.log(
      `\nSummary: ${report.summary.pass} passed, ${report.summary.warn} warnings, ${report.summary.fail} failed.`,
    );
    if (report.summary.fail > 0) {
      console.log('Tip: Run `npx github:JunnDung/vibe-coding-for-everyone init --yes` or fix the [FAIL] items above.\n');
      return 1;
    }
    return 0;
  }
  if (args.command !== 'init') {
    console.error(`Unknown command: "${args.command}". Run with --help to see usage.`);
    return 1;
  }

  const shouldPrompt =
    process.stdin.isTTY &&
    !args.yes &&
    !args.preset &&
    !args.agents &&
    !args.dryRun;

  if (shouldPrompt) {
    await promptInteractive(args);
  }

  const plan = buildCopyPlan(args);
  const results = executeCopyPlan(plan, args.dir, {
    force: args.force,
    dryRun: args.dryRun,
  });

  const label = args.dryRun ? '[DRY RUN] ' : '';
  console.log(`\n${label}Vibe Coding workspace scaffold summary (${args.dir}):`);

  for (const file of results.created) {
    console.log(`  + create    ${file}`);
  }
  for (const file of results.overwritten) {
    console.log(`  ~ overwrite ${file}`);
  }
  for (const file of results.skipped) {
    console.log(`  - skip      ${file} (already exists; use --force to overwrite)`);
  }

  console.log(
    `\nDone: ${results.created.length} created, ${results.overwritten.length} overwritten, ${results.skipped.length} skipped.`,
  );

  if (!args.dryRun) {
    console.log(`
Next steps:
  1. Fill in Project Overview & Commands in AGENTS.md
  2. Write your first spec in specs/feature-spec.md (or run the spec-driven-feature skill)
  3. Open Claude Code, Codex CLI, Cursor, Gemini CLI, or OpenCode and start shipping!
`);
  }

  return 0;
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(__filename)
) {
  runCli()
    .then((code) => {
      process.exitCode = code;
    })
    .catch((err) => {
      console.error(`Error: ${err.message}`);
      process.exitCode = 1;
    });
}
