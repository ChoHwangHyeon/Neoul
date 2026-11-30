import { neon } from '@neondatabase/serverless';
import { timingSafeEqual } from 'node:crypto';

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;

export function db() {
  if (!url) throw new Error('DATABASE_URL 환경변수가 없어요');
  return neon(url);
}

export async function ensureTable(sql) {
  await sql`create table if not exists app_state (
    id text primary key,
    data jsonb not null,
    updated_at timestamptz not null default now()
  )`;
}

export function isAdmin(req) {
  const given = String(req.headers['x-admin-password'] || '');
  const real = String(process.env.ADMIN_PASSWORD || '');
  if (!real || !given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(real);
  return a.length === b.length && timingSafeEqual(a, b);
}
