import { mkdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

const PRODUCTION_API = 'https://api.attelier.ai';

export const cliTokenFile = () =>
  path.resolve(process.env.ATTELIER_API_TOKEN_FILE || path.join(homedir(), '.config', 'attelier', 'mcp-token'));

export function resolveCliToken(env = process.env) {
  const inline = env.ATTELIER_API_TOKEN?.trim();
  if (inline) return inline;
  const appUrl = (env.ATTELIER_API_URL || PRODUCTION_API).replace(/\/+$/, '');
  if (!env.ATTELIER_API_TOKEN_FILE && appUrl !== PRODUCTION_API) {
    return undefined;
  }
  const file = cliTokenFile();
  let info;
  try {
    info = statSync(file);
  } catch (error) {
    if (error.code === 'ENOENT' && !env.ATTELIER_API_TOKEN_FILE) return undefined;
    throw new Error(`Cannot read ${file}. Run \`attelier login\` or set ATTELIER_API_TOKEN.`);
  }
  if (!info.isFile() || info.size > 4096) throw new Error('The token file must be a small regular file.');
  if (process.platform !== 'win32' && ((info.mode & 0o077) !== 0 || info.uid !== process.getuid())) {
    throw new Error('The token file must belong to you and have permissions 0600.');
  }
  const value = readFileSync(file, 'utf8').trim();
  return value || undefined;
}

export function saveCliToken(token) {
  const clean = token.trim();
  if (!/^dir_[A-Za-z0-9_-]{43}$/.test(clean)) {
    throw new Error('Use a Workspace key beginning dir_ from app.attelier.ai/account/api-keys.');
  }
  const file = cliTokenFile();
  const dir = path.dirname(file);
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const temp = path.join(dir, `.mcp-token-${randomUUID()}`);
  writeFileSync(temp, `${clean}\n`, { mode: 0o600, flag: 'wx' });
  renameSync(temp, file);
  return file;
}

export async function promptHiddenToken() {
  if (process.env.ATTELIER_API_TOKEN?.trim()) return process.env.ATTELIER_API_TOKEN.trim();
  if (!process.stdin.isTTY || !process.stdin.setRawMode) {
    throw new Error('Run login in an interactive terminal, or pass ATTELIER_API_TOKEN via environment.');
  }
  process.stderr.write('Paste your Workspace key (dir_…, hidden), then Enter: ');
  return new Promise((resolve, reject) => {
    let value = '';
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.setEncoding('utf8');
    const finish = (error) => {
      process.stdin.off('data', onData);
      process.stdin.setRawMode(false);
      process.stdin.pause();
      process.stderr.write('\n');
      if (error) reject(error);
      else resolve(value.trim());
    };
    const onData = (chunk) => {
      for (const ch of chunk) {
        if (ch === '\u0003' || ch === '\u0004') return finish(new Error('Login cancelled.'));
        if (ch === '\r' || ch === '\n') return finish();
        if (ch === '\u007f' || ch === '\b') value = value.slice(0, -1);
        else if (/^[A-Za-z0-9_-]$/.test(ch)) value += ch;
        if (value.length > 4096) return finish(new Error('Invalid Workspace key.'));
      }
    };
    process.stdin.on('data', onData);
  });
}
