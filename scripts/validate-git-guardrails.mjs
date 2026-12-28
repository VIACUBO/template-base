import { execSync } from 'node:child_process';

const BRANCH_REGEX =
  /^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)\/[A-Z]+-[0-9]+-[a-z0-9-]+$/;

function runGit(command) {
  try {
    return execSync(command, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
}

const branch = runGit('git rev-parse --abbrev-ref HEAD');

// Allow detached HEAD during interactive rebase
if (branch && branch !== 'HEAD') {
  if (branch === 'main' || branch === 'master') {
    console.error(
      "\n[VIACUBO Guardrail] Direct commits to 'main' are forbidden.\n" +
        'Create a short-lived branch linked to a Jira issue first:\n' +
        '  git switch -c feat/VIA-12-short-description\n',
    );
    process.exit(1);
  }

  if (!BRANCH_REGEX.test(branch)) {
    console.error(
      `\n[VIACUBO Guardrail] Invalid branch name: '${branch}'.\n` +
        'Expected format: <type>/<JIRA_KEY>-<kebab-case-slug>\n' +
        'Allowed types: feat, fix, docs, style, refactor, perf, test, build, ci, chore, revert\n' +
        'Example: feat/VIA-12-add-totp-validation\n',
    );
    process.exit(1);
  }
}

const gpgSign = runGit('git config --get commit.gpgsign').toLowerCase();
if (gpgSign !== 'true') {
  console.error(
    '\n[VIACUBO Guardrail] Cryptographic commit signing (Verified) is mandatory.\n' +
      'Configure your SSH Signing Key before committing:\n' +
      '  git config --global gpg.format ssh\n' +
      '  git config --global user.signingkey ~/.ssh/id_ed25519.pub\n' +
      '  git config --global commit.gpgsign true\n',
  );
  process.exit(1);
}
