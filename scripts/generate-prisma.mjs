import { spawnSync } from 'node:child_process';
import path from 'node:path';

const executable = path.join(
  process.cwd(),
  'node_modules',
  '.bin',
  process.platform === 'win32' ? 'prisma.cmd' : 'prisma',
);
const fallback =
  'postgresql://postgres:postgres@127.0.0.1:5432/communityshield';
const result = spawnSync(executable, ['generate'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
  env: {
    ...process.env,
    DATABASE_URL: process.env.DATABASE_URL || fallback,
    DIRECT_URL: process.env.DIRECT_URL || process.env.DATABASE_URL || fallback,
  },
});
process.exit(result.status ?? 1);
