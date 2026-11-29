// Stored transcripts get published, so no form of a machine path may survive in them.
import assert from 'node:assert/strict';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

import { MACHINE_OUTPUT_REMOVED, scrubPaths, withoutMachineOutput } from './lib/claude.mjs';
import { REPO_ROOT } from './lib/store.mjs';

const workspace = join(homedir(), 'AppData', 'Local', 'Temp', 'ux-eval-abc123');
const slug = path => path.replace(/[:\\/]/g, '-');
const forward = path => path.replaceAll('\\', '/');

test('every spelling of the workspace and the home directory is replaced', () => {
  const spellings = [
    workspace, forward(workspace), JSON.stringify(workspace).slice(1, -1), slug(workspace),
    homedir(), forward(homedir()), JSON.stringify(homedir()).slice(1, -1), slug(homedir()),
    forward(homedir()).replace(/^([A-Za-z]):/, (_, drive) => '/' + drive.toLowerCase()),
  ];
  for (const spelling of spellings) {
    const scrubbed = scrubPaths('before ' + spelling + ' after', workspace);
    assert.match(scrubbed, /^before <(workspace|home)>[^ ]* after$/, spelling);
    assert.ok(!scrubbed.includes(homedir().split(/[\\/]/).at(-1)), spelling);
  }
});

test('the path of this repository is replaced, in a file URL too', () => {
  const page = join(REPO_ROOT, 'evals', 'results', 'dev', 'index.html');
  assert.equal(scrubPaths(page, workspace), join('<repo>', 'evals', 'results', 'dev', 'index.html'));
  assert.equal(scrubPaths('file:///' + forward(page), workspace), 'file:///<repo>/evals/results/dev/index.html');
});

test('the account name in a directory listing is replaced, the same name in page content is not', () => {
  const account = homedir().split(/[\\/]/).at(-1);
  const listing = 'drwxr-xr-x 1 ' + account + ' 197121 0 Nov 28 15:31 .git';
  assert.equal(scrubPaths(listing, workspace), 'drwxr-xr-x 1 user 197121 0 Nov 28 15:31 .git');
  const sampleData = "{ name: '" + account + " B.', where: 'Innsbruck' }";
  assert.equal(scrubPaths(sampleData, workspace), sampleData);
});

const toolCall = (id, command) => JSON.stringify({ type: 'assistant', message: { content: [{ type: 'tool_use', id, name: 'Bash', input: { command } }] } });
const toolAnswer = (id, output) => JSON.stringify({
  type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: id, content: output }] }, tool_use_result: { stdout: output, stderr: '' },
});

test('the output of a command that looked at the machine outside the workspace is removed', () => {
  const commands = [
    'ls <home>/AppData/Roaming/npm/node_modules | head', 'ls ~/AppData/Local/ms-playwright', 'ls ~', 'ls $HOME', 'dir %USERPROFILE%',
    'ls <home>/AppData/Local/Temp', 'ls /tmp', 'ls $TEMP/*', 'ls ..', 'ls "$PWD/.."', 'cat <home>/AppData/Local/Temp/x/../../../notes.txt',
    'ls $(npm root -g)', 'npm ls -g --depth=0', 'npm config list', 'git config --list', 'cd <workspace> && env', 'whoami',
  ];
  for (const command of commands) {
    const stored = withoutMachineOutput([toolCall('call-1', command), toolAnswer('call-1', 'some-private-tool\nanother-tool')].join('\n'));
    assert.ok(!stored.includes('some-private-tool'), command);
    const answer = JSON.parse(stored.split('\n')[1]);
    assert.equal(answer.message.content[0].content, MACHINE_OUTPUT_REMOVED, command);
    assert.equal(answer.tool_use_result, MACHINE_OUTPUT_REMOVED, command);
  }
});

test('a command in the workspace or in a folder of its own under temp keeps its output, byte for byte', () => {
  const commands = [
    'node .claude/skills/ux-laws/scripts/ux-audit.mjs index.html --out /tmp/ux', 'ls <home>/AppData/Local/Temp/ux', 'cd <workspace> && ls',
    "msedge.exe --headless=new --screenshot='<workspace>/../t1.png' 'file:///<workspace>/../t1.html'", 'set -e; node check.mjs',
    'env CI=1 node check.mjs', 'node -e "console.log(document.querySelectorAll(\'h2 ~ p\').length)"', 'ls $TEMP/uxa2',
  ];
  for (const command of commands) {
    const transcript = [toolCall('call-1', command), toolAnswer('call-1', 'desktop.png\nmobile.png')].join('\n');
    assert.equal(withoutMachineOutput(transcript), transcript, command);
  }
});
test('text without machine paths is left alone', () => {
  assert.equal(scrubPaths('{"file":"index.html"}', workspace), '{"file":"index.html"}');
});
