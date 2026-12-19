/**
 * Commit message check, run by the commit-msg hook.
 * Format: "type: short summary"
 * Types: feat, fix, chore, docs, test, refactor, style, ci, perf
 */
import { readFileSync } from 'node:fs';

const file = process.argv[2];
const firstLine = readFileSync(file, 'utf8').split('\n')[0].trim();
const pattern = /^(feat|fix|chore|docs|test|refactor|style|ci|perf)(\([\w-]+\))?: .{3,100}$/;

// Let merge and revert commits through.
if (/^(Merge|Revert) /.test(firstLine) || pattern.test(firstLine)) {
  process.exit(0);
}

console.error(`
Commit message not accepted:
  "${firstLine}"

Use:  type: short summary
Types: feat, fix, chore, docs, test, refactor, style, ci, perf
Example: feat: add expense form
`);
process.exit(1);
