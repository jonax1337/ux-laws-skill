// One isolated 'claude -p' process: the user's own settings, hooks, plugins, skills, MCP servers and CLAUDE.md stay out.
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { basename, join } from 'node:path';

import { REPO_ROOT } from './store.mjs';

const ISOLATION_FLAGS = ['--setting-sources', 'project', '--strict-mcp-config', '--no-session-persistence'];
const NO_SKILLS_FLAG = '--disable-slash-commands';
// Code Mode: the agent calls its tools from scripts run by one REPL tool, which saves round trips. The opt-in has to
// come from a settings source; the same variable set only in the shell is refused. The stream still reports the
// inner calls (Read, Write, Bash, Skill) under their own names.
const CODE_MODE_SETTINGS = JSON.stringify({ env: { CLAUDE_CODE_EXPERIMENTAL_CODE_MODE: 'true' } });
const REPL_DISPATCH = /tool_dispatch_start tool=REPL\b/g;
// A run started from inside a Claude Code session must behave like one started from a plain terminal.
const SESSION_VARIABLE = /^CLAUDE/i;
const SECRET_VARIABLE = /(^|_)(TOKEN|SECRET|PASSWORD|PASSWD|CREDENTIALS?|API_?KEY|ACCESS_KEY|PRIVATE_KEY)$/i;
// Stream events that describe the account the eval ran under, not the run.
const ACCOUNT_EVENTS = new Set(['rate_limit_event']);
// The owner column of 'ls -l' output: permissions, link count, then the account name.
const LS_OWNER_PREFIX = '([-dlrwxsStT]{10}[+.@]?\\s+\\d+\\s+)';
// Where this repository is checked out, without the trailing separator: stored measurements name pages by full path.
const REPO_PATH = REPO_ROOT.replace(/[\\/]$/, '');
// A command that looks at the machine outside the workspace prints what is installed or configured there. Its output is
// not stored. This is a list of known ways out, not a proof: read transcripts before publishing them.
// The patterns match text in which paths are already replaced.
const SEP = String.raw`[\\/]+`;
const END = String.raw`(?=$|[\s"'\x60;&|)*])`;
const HOME_VARIABLE = String.raw`(?:<home>|\$\{?HOME\}?|%USERPROFILE%|\$USERPROFILE|\$env:(?:USERPROFILE|HOME))`;
const TILDE = String.raw`(?<![\w.~/\\-])~`;
const TEMP_FOLDER = String.raw`(?:(?<![\w<>-])/tmp|\$\{?TE?MP(?:DIR)?\}?|%TE?MP%|\$env:TE?MP)`;
const LISTING_COMMAND = String.raw`\b(?:ls|dir|cd|find|tree|du|gci|Get-ChildItem)\b[^|;&\n]*\s`;
const AT_COMMAND_START = String.raw`(?:^|[;&|(]\s*)`;
const WAYS_OUT = [
  // the home directory, except a named file or folder in its temp folder
  '(?:' + HOME_VARIABLE + '|' + TILDE + ')' + SEP + '(?!AppData' + SEP + 'Local' + SEP + 'Temp' + SEP + String.raw`[\w.-])`,
  HOME_VARIABLE + END,
  LISTING_COMMAND + TILDE + END,
  // the temp folder itself, and the folders above the workspace
  TEMP_FOLDER + String.raw`[\\/]*` + END,
  String.raw`(?:^|[\s"'=(/\\])\.\.(?:[\\/]+\.\.)*[\\/]*` + END,
  String.raw`\.\.[\\/]+\.\.`,
  // what is installed and configured
  String.raw`\$\(npm root -g\)|\x60npm root -g\x60|\bnpm (?:ls|list|config)\b|\bgit config\b`,
  AT_COMMAND_START + String.raw`(?:env|printenv|set)\s*(?:$|[;&|>\n])`,
  AT_COMMAND_START + String.raw`(?:tasklist|systeminfo|whoami|hostname|ipconfig|wmic|net\s+user|reg\s+query|Get-Process|Get-ChildItem\s+Env:|gci\s+env:)\b`,
];
const LOOKS_AT_MACHINE = new RegExp(WAYS_OUT.join('|'), 'im');
const LOOKED_AT_FIELDS = ['command', 'code', 'file_path', 'path', 'pattern'];
export const MACHINE_OUTPUT_REMOVED = '<output removed: the command looked at the machine outside the workspace>';

/**
 * Runs Claude Code headless in Code Mode and resolves with its stream-json events and the number of REPL calls,
 * which is the proof that Code Mode was on (read from the debug log, the stream does not show them).
 * withSkills keeps skill discovery on, so a skill installed in <cwd>/.claude/skills can load.
 */
export function runClaude({ prompt, cwd, model, effort, tools, withSkills, budgetUsd, timeoutMs, extraEnv = {} }) {
  // Outside the working directory, so the agent never sees it.
  const debugFile = join(tmpdir(), 'ux-eval-debug-' + randomUUID() + '.log');
  const args = [
    '-p', '--model', model, '--effort', effort,
    '--tools', tools.join(','), '--allowedTools', ...tools,
    '--permission-mode', 'dontAsk',
    ...ISOLATION_FLAGS, ...(withSkills ? [] : [NO_SKILLS_FLAG]),
    '--settings', CODE_MODE_SETTINGS,
    '--max-budget-usd', budgetUsd.toFixed(2),
    '--output-format', 'stream-json', '--verbose', '--debug-file', debugFile,
  ];
  return new Promise((resolveRun, reject) => {
    const child = spawn('claude', args, { cwd, env: agentEnvironment(extraEnv), windowsHide: true });
    const timer = setTimeout(() => child.kill(), timeoutMs);
    let stdout = '';
    let stderr = '';
    child.stdout.setEncoding('utf8').on('data', chunk => { stdout += chunk; });
    child.stderr.setEncoding('utf8').on('data', chunk => { stderr += chunk; });
    child.on('error', reject);
    child.on('close', exitCode => {
      clearTimeout(timer);
      resolveRun({ events: parseEvents(stdout), exitCode, stderr, replCalls: countReplCalls(debugFile) });
    });
    child.stdin.end(prompt);
  });
}

function countReplCalls(debugFile) {
  if (!existsSync(debugFile)) return 0;
  const calls = readFileSync(debugFile, 'utf8').match(REPL_DISPATCH)?.length ?? 0;
  rmSync(debugFile, { force: true });
  return calls;
}

/** The current environment without the calling session's variables and without anything that looks like a secret. */
function agentEnvironment(extraEnv) {
  const kept = Object.fromEntries(
    Object.entries(process.env).filter(([name]) => !SECRET_VARIABLE.test(name) && !SESSION_VARIABLE.test(name)),
  );
  return { ...kept, CLAUDE_CODE_DISABLE_CLAUDE_MDS: '1', ...extraEnv };
}

function parseEvents(stdout) {
  return stdout.split('\n').filter(line => line.trimStart().startsWith('{')).map(line => JSON.parse(line));
}

export function resultEvent(events) {
  return events.findLast(event => event.type === 'result') ?? {};
}

export function toolCalls(events) {
  return events
    .filter(event => event.type === 'assistant')
    .flatMap(event => event.message?.content ?? [])
    .filter(block => block.type === 'tool_use')
    .map(block => ({ name: block.name, input: block.input ?? {} }));
}

/**
 * The transcript as it is stored: no account events, machine paths replaced by placeholders, and no output of
 * commands that looked at the machine outside the workspace.
 */
export function publishableTranscript(events, workspace) {
  const lines = events.filter(event => !ACCOUNT_EVENTS.has(event.type)).map(event => JSON.stringify(event)).join('\n');
  return withoutMachineOutput(scrubPaths(lines, workspace)) + '\n';
}

/** Takes transcript text with paths already replaced, so it works on stored transcripts too. Other lines stay as they are. */
export function withoutMachineOutput(transcript) {
  const lines = transcript.split('\n');
  const events = lines.map(line => (line.startsWith('{') ? JSON.parse(line) : {}));
  const machineCalls = new Set(events.flatMap(blocksOf).filter(looksAtMachine).map(block => block.id));
  const answersMachineCall = block => machineCalls.has(block.tool_use_id);
  return lines
    .map((line, index) => (blocksOf(events[index]).some(answersMachineCall) ? JSON.stringify(withoutOutput(events[index], answersMachineCall)) : line))
    .join('\n');
}

function blocksOf(event) {
  return Array.isArray(event.message?.content) ? event.message.content : [];
}

function looksAtMachine(block) {
  if (block.type !== 'tool_use') return false;
  return LOOKED_AT_FIELDS.some(field => LOOKS_AT_MACHINE.test(block.input?.[field] ?? ''));
}

function withoutOutput(event, answersMachineCall) {
  const content = event.message.content.map(block => (answersMachineCall(block) ? { ...block, content: MACHINE_OUTPUT_REMOVED } : block));
  const cleaned = { ...event, message: { ...event.message, content } };
  if ('tool_use_result' in event) cleaned.tool_use_result = MACHINE_OUTPUT_REMOVED;
  return cleaned;
}

export function scrubPaths(text, workspace) {
  let scrubbed = text;
  for (const [path, placeholder] of [[workspace, '<workspace>'], [REPO_PATH, '<repo>'], [homedir(), '<home>']]) {
    for (const variant of pathVariants(path)) scrubbed = scrubbed.replaceAll(variant, placeholder);
  }
  const account = basename(homedir()).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return scrubbed.replace(new RegExp(LS_OWNER_PREFIX + account + '(?=\\s)', 'g'), '$1user');
}

/**
 * A Windows path shows up with backslashes, JSON-escaped backslashes, forward slashes, as /c/... in a shell,
 * and as the folder name Claude Code derives from it (C--Users-name-...).
 */
function pathVariants(path) {
  const forward = path.replaceAll('\\', '/');
  const msys = forward.replace(/^([A-Za-z]):/, (_, drive) => '/' + drive.toLowerCase());
  const escaped = path.replaceAll('\\', '\\\\');
  const projectSlug = path.replace(/[:\\/]/g, '-');
  const variants = [escaped, path, forward, msys, projectSlug];
  return [...new Set(variants.flatMap(variant => [variant, lowerDrive(variant)]))];
}

function lowerDrive(path) {
  return path.replace(/^[A-Z]:/, drive => drive.toLowerCase());
}
