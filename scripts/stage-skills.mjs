import { cpSync, mkdirSync, rmSync } from 'node:fs';
const target = new URL('../kit/skills/', import.meta.url);
rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });
cpSync(new URL('../kit/craft-skills/', import.meta.url), target, { recursive: true });
