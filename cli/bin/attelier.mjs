#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { homedir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AttelierClient } from '../src/client.mjs';
import { cliTokenFile, promptHiddenToken, saveCliToken } from '../src/auth.mjs';

const help = `attelier login | doctor
attelier models [model] | upload FILE --mime TYPE | quote --model MODEL --input JSON_FILE
attelier run --quote ID --idempotency-key KEY [--wait] [--timeout SECONDS]
attelier jobs [ID] [--limit N] [--cursor ID] | cancel ID | download ID --output FILE
attelier usage | projects [ID]
attelier influencers [ID] | influencer-quote ID --input JSON_FILE | influencer-run ID --quote ID --idempotency-key KEY [--reservation-id ID]
attelier mcp list | mcp call NAME [--input JSON_FILE | --args JSON]
attelier skills list | skills install [--agent codex|claude|all] [--dest DIR]
All commands support --json. Configure ATTELIER_API_TOKEN (or run login), ATTELIER_API_URL and ATTELIER_INFERENCE_URL.
A local timeout never retries a purchase; resume with jobs ID or the same quote and idempotency key.`;

const skillsRoot = () => {
  const candidates = [
    path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../skills'),
    path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../skills'),
  ];
  return candidates.find((dir) => existsSync(dir));
};

const listBundledSkills = () => {
  const root = skillsRoot();
  if (!root) return [];
  return readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(path.join(root, entry.name, 'SKILL.md')))
    .map((entry) => {
      const text = readFileSync(path.join(root, entry.name, 'SKILL.md'), 'utf8');
      const frontmatter = /^---\n([\s\S]*?)\n---/.exec(text)?.[1] ?? '';
      const name = /^name:\s*(.+)$/m.exec(frontmatter)?.[1]?.trim() || entry.name;
      const description = /^description:\s*(.+)$/m.exec(frontmatter)?.[1]?.trim() || '';
      return { id: entry.name, name, description, sourceDir: path.join(root, entry.name) };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
};

const redact = (msg) => String(msg || '').replace(/dir_[A-Za-z0-9_-]{43}/g, '[redacted]');

try {
  const { values: v, positionals: [command, sub, ...extra] } = parseArgs({
    allowPositionals: true,
    options: {
      json: { type: 'boolean' },
      help: { type: 'boolean' },
      wait: { type: 'boolean' },
      model: { type: 'string' },
      input: { type: 'string' },
      args: { type: 'string' },
      quote: { type: 'string' },
      'idempotency-key': { type: 'string' },
      'reservation-id': { type: 'string' },
      timeout: { type: 'string' },
      limit: { type: 'string' },
      cursor: { type: 'string' },
      mime: { type: 'string' },
      output: { type: 'string' },
      agent: { type: 'string' },
      dest: { type: 'string' },
    },
  });

  if (v.help || !command) {
    console.log(help);
  } else {
    const known = ['login', 'doctor', 'models', 'upload', 'quote', 'run', 'jobs', 'cancel', 'download', 'usage', 'projects', 'influencers', 'influencer-quote', 'influencer-run', 'mcp', 'skills'];
    if (!known.includes(command)) throw new Error(`Unknown command: ${command}`);
    if ((command === 'mcp' && extra.length > 1) || (command !== 'mcp' && extra.length) || (sub && ['login', 'doctor', 'quote', 'run', 'usage'].includes(command))) {
      throw new Error(`Unexpected argument for ${command}`);
    }
    const limit = Number(v.limit ?? 50);
    if (!Number.isSafeInteger(limit) || limit < 1) throw new Error('--limit must be a positive integer');
    const required = (value, name) => {
      if (!value) throw new Error(`${name} is required`);
      return value;
    };
    const appUrl = process.env.ATTELIER_API_URL || 'https://api.attelier.ai';
    const inferenceUrl = process.env.ATTELIER_INFERENCE_URL || 'https://inference.attelier.ai';
    const makeClient = (keyOverride) => new AttelierClient({ appUrl, inferenceUrl, ...(keyOverride ? { key: keyOverride } : {}) });

    let value;
    if (command === 'login') {
      const token = await promptHiddenToken();
      if (!/^dir_[A-Za-z0-9_-]{43}$/.test(token)) {
        throw new Error('Use a Workspace key beginning dir_ from app.attelier.ai/account/api-keys.');
      }
      const client = makeClient(token);
      await client.usage().catch(() => client.models()).catch(() => client.mcpRpc('tools/list'));
      const savedPath = saveCliToken(token);
      value = { saved: true, tokenFile: savedPath };
    } else if (command === 'doctor') {
      const tokenSource = process.env.ATTELIER_API_TOKEN?.trim() ? 'env' : 'file';
      const tokenPath = cliTokenFile();
      let tokenMode;
      if (tokenSource === 'file' && existsSync(tokenPath)) {
        tokenMode = '0' + (statSync(tokenPath).mode & 0o777).toString(8);
      }
      const client = makeClient();
      const apiProbe = await client.usage().then(() => ({ ok: true })).catch((err) => ({ ok: false, error: redact(err.message) }));
      const inferenceProbe = await client.models().then((res) => ({ ok: true, models: Array.isArray(res?.models) ? res.models.length : Array.isArray(res) ? res.length : undefined })).catch((err) => ({ ok: false, error: redact(err.message) }));
      const hasBin = (bin) => spawnSync(bin, ['-version'], { stdio: 'ignore' }).status === 0;
      value = {
        ok: apiProbe.ok && inferenceProbe.ok,
        tokenSource,
        ...(tokenMode ? { tokenMode } : {}),
        appUrl,
        inferenceUrl,
        api: apiProbe,
        inference: inferenceProbe,
        ffmpeg: hasBin('ffmpeg'),
        ffprobe: hasBin('ffprobe'),
      };
      if (!value.ok) process.exitCode = 1;
    } else if (command === 'skills') {
      const action = required(sub, 'skills subcommand (list|install)');
      const skills = listBundledSkills();
      if (action === 'list') {
        value = { skills: skills.map(({ id, name, description }) => ({ id, name, description })) };
      } else if (action === 'install') {
        const targets = v.dest
          ? [path.resolve(v.dest)]
          : (v.agent === 'claude' ? [path.join(homedir(), '.claude', 'skills')]
            : v.agent === 'codex' ? [path.join(homedir(), '.agents', 'skills')]
              : !v.agent || v.agent === 'all' ? [path.join(homedir(), '.agents', 'skills'), path.join(homedir(), '.claude', 'skills')]
                : (() => { throw new Error('--agent must be codex, claude, or all'); })());
        const installed = [];
        for (const dir of targets) {
          mkdirSync(dir, { recursive: true, mode: 0o755 });
          for (const skill of skills) {
            const target = path.join(dir, skill.id);
            cpSync(skill.sourceDir, target, { recursive: true });
            installed.push({ skill: skill.id, path: target });
          }
        }
        value = { installed };
      } else {
        throw new Error(`Unknown skills subcommand: ${action}`);
      }
    } else if (command === 'mcp') {
      const action = required(sub, 'mcp subcommand (list|call)');
      const client = makeClient();
      if (action === 'list') {
        value = await client.mcpRpc('tools/list');
      } else if (action === 'call') {
        const toolName = required(extra[0], 'TOOL_NAME');
        if (v.input && v.args) throw new Error('Pass either --input or --args, not both');
        const toolArgs = v.input
          ? JSON.parse(await readFile(v.input, 'utf8'))
          : v.args
            ? JSON.parse(v.args)
            : {};
        value = await client.mcpRpc('tools/call', { name: toolName, arguments: toolArgs });
      } else {
        throw new Error(`Unknown mcp subcommand: ${action}`);
      }
    } else {
      const client = makeClient();
      if (command === 'models') value = await client.models(sub);
      else if (command === 'upload') value = await client.upload(await readFile(required(sub, 'FILE')), required(v.mime, '--mime'));
      else if (command === 'quote') value = await client.quote(required(v.model, '--model'), JSON.parse(await readFile(required(v.input, '--input'), 'utf8')));
      else if (command === 'run') {
        const timeoutMs = Number(v.timeout ?? 600) * 1000;
        if (!Number.isFinite(timeoutMs) || timeoutMs < 0) throw new Error('Invalid timeout');
        const quoteId = required(v.quote, '--quote');
        const idem = required(v['idempotency-key'], '--idempotency-key');
        try {
          value = await client.start(quoteId, idem);
        } catch (error) {
          error.message += ` Resume only with quote ${quoteId} and idempotency key ${idem}.`;
          throw error;
        }
        if (v.wait) value = await client.wait(value.id, { timeoutMs });
      } else if (command === 'jobs') value = await client.jobs(sub, { limit, cursor: v.cursor });
      else if (command === 'cancel') value = await client.cancel(required(sub, 'ID'));
      else if (command === 'download') value = await client.download(required(sub, 'ID'), required(v.output, '--output'));
      else if (command === 'usage') value = await client.usage();
      else if (command === 'projects') value = await client.projects(sub);
      else if (command === 'influencers') value = await client.influencers(sub);
      else if (command === 'influencer-quote') value = await client.influencerQuote(required(sub, 'ID'), JSON.parse(await readFile(required(v.input, '--input'), 'utf8')));
      else if (command === 'influencer-run') value = await client.influencerStart(required(sub, 'ID'), { quoteId: required(v.quote, '--quote'), reservationId: v['reservation-id'], idempotencyKey: required(v['idempotency-key'], '--idempotency-key') });
    }
    console.log(JSON.stringify(value, null, v.json ? undefined : 2));
    if (value?.waitTimedOut) process.exitCode = 2;
    else if (command === 'run' && v.wait && ['failed', 'cancelled'].includes(value?.status)) process.exitCode = 1;
  }
} catch (error) {
  console.error(JSON.stringify({ error: { message: redact(error.message), status: error.status, code: error.code, requestId: error.requestId, retryAfter: error.retryAfter } }));
  process.exitCode = 1;
}