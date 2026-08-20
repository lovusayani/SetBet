import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { promisify } from 'node:util';
import { neon } from '@neondatabase/serverless';
import type { Plugin } from 'vite';
import { loginSchema, normalizePhone, registrationRequestSchema } from '../src/validation/auth';

const scrypt = promisify(scryptCallback);
const SESSION_DAYS = 30;
const schema = `
CREATE TABLE IF NOT EXISTS setbet_users (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), username TEXT NOT NULL, username_normalized TEXT NOT NULL UNIQUE, email TEXT NOT NULL, email_normalized TEXT NOT NULL UNIQUE, phone TEXT, password_hash TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW());
CREATE UNIQUE INDEX IF NOT EXISTS setbet_users_phone_unique ON setbet_users (phone) WHERE phone IS NOT NULL;
CREATE TABLE IF NOT EXISTS setbet_sessions (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), user_id UUID NOT NULL REFERENCES setbet_users(id) ON DELETE CASCADE, token_hash TEXT NOT NULL UNIQUE, expires_at TIMESTAMPTZ NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW());
CREATE INDEX IF NOT EXISTS setbet_sessions_token_hash_idx ON setbet_sessions(token_hash);`;
const normalized = (value: string) => value.toLocaleLowerCase('en-US');
const tokenHash = (token: string) => createHash('sha256').update(token).digest('hex');
const sessionToken = () => randomBytes(32).toString('base64url');
function json(response: ServerResponse, status: number, body: unknown) { response.statusCode = status; response.setHeader('Content-Type', 'application/json; charset=utf-8'); response.end(JSON.stringify(body)); }
function setCookie(response: ServerResponse, token: string, maxAge: number) { response.setHeader('Set-Cookie', `sb_session=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${maxAge}`); }
async function readBody(request: IncomingMessage): Promise<unknown> {
  let raw = '';
  for await (const chunk of request) {
    raw += chunk;
    if (raw.length > 16_384) throw new Error('REQUEST_TOO_LARGE');
  }
  try { return JSON.parse(raw) as unknown; } catch { return {}; }
}
async function hashPassword(password: string) { const salt = randomBytes(16).toString('hex'); const derived = await scrypt(password, salt, 64) as Buffer; return `scrypt:${salt}:${derived.toString('hex')}`; }
async function verifyPassword(password: string, stored: string) { const [, salt, expectedHex] = stored.split(':'); if (!salt || !expectedHex) return false; const expected = Buffer.from(expectedHex, 'hex'); const actual = await scrypt(password, salt, expected.length) as Buffer; return expected.length === actual.length && timingSafeEqual(expected, actual); }

export function authApiPlugin(databaseUrl?: string): Plugin {
  const sql = databaseUrl ? neon(databaseUrl) : undefined;
  let schemaReady: Promise<void> | undefined;
  const ensureSchema = () => schemaReady ??= (async () => { if (!sql) throw new Error('DATABASE_URL is not configured'); await sql`CREATE EXTENSION IF NOT EXISTS pgcrypto`; for (const statement of schema.split(';').map((part) => part.trim()).filter(Boolean)) await sql.query(statement); })();
  return { name: 'setbet-auth-api', configureServer(server) { server.middlewares.use('/api/auth', async (request, response, next) => {
    if (!sql) return json(response, 503, { message: 'Authentication is not configured. Add DATABASE_URL to .env.local.' });
    try {
      await ensureSchema();
      const path = request.url ?? '/';
      if (request.method === 'POST' && path === '/register') {
        const parsed = registrationRequestSchema.safeParse(await readBody(request));
        if (!parsed.success) return json(response, 400, { message: parsed.error.issues[0]?.message ?? 'Invalid registration details.' });
        const { username, email, password } = parsed.data;
        const phone = parsed.data.phone ? normalizePhone(parsed.data.phone) : null;
        const rows = await sql`INSERT INTO setbet_users (username, username_normalized, email, email_normalized, phone, password_hash) VALUES (${username}, ${normalized(username)}, ${email}, ${normalized(email)}, ${phone}, ${await hashPassword(password)}) RETURNING id, username, email`;
        const user = rows[0]; const token = sessionToken(); await sql`INSERT INTO setbet_sessions (user_id, token_hash, expires_at) VALUES (${user.id}, ${tokenHash(token)}, NOW() + (${SESSION_DAYS} || ' days')::interval)`; setCookie(response, token, SESSION_DAYS * 86400); return json(response, 201, { user });
      }
      if (request.method === 'POST' && path === '/login') {
        const parsed = loginSchema.safeParse(await readBody(request));
        if (!parsed.success) return json(response, 400, { message: parsed.error.issues[0]?.message ?? 'Invalid login details.' });
        const { identifier, password } = parsed.data;
        const phoneIdentifier = /^[+\d][\d\s-]+$/.test(identifier) ? normalizePhone(identifier) : identifier;
        const rows = await sql`SELECT id, username, email, password_hash FROM setbet_users WHERE username_normalized = ${normalized(identifier)} OR email_normalized = ${normalized(identifier)} OR phone = ${phoneIdentifier} LIMIT 1`; const user = rows[0];
        if (!user || !(await verifyPassword(password, user.password_hash as string))) return json(response, 401, { message: 'Invalid login details.' });
        const token = sessionToken(); await sql`INSERT INTO setbet_sessions (user_id, token_hash, expires_at) VALUES (${user.id}, ${tokenHash(token)}, NOW() + (${SESSION_DAYS} || ' days')::interval)`; setCookie(response, token, SESSION_DAYS * 86400); return json(response, 200, { user: { id: user.id, username: user.username, email: user.email } });
      }
      if (request.method === 'POST' && path === '/logout') { const token = request.headers.cookie?.match(/(?:^|; )sb_session=([^;]+)/)?.[1]; if (token) await sql`DELETE FROM setbet_sessions WHERE token_hash = ${tokenHash(token)}`; setCookie(response, '', 0); return json(response, 200, { ok: true }); }
      if (request.method === 'GET' && path === '/me') { const token = request.headers.cookie?.match(/(?:^|; )sb_session=([^;]+)/)?.[1]; const rows = token ? await sql`SELECT u.id, u.username, u.email FROM setbet_sessions s JOIN setbet_users u ON u.id = s.user_id WHERE s.token_hash = ${tokenHash(token)} AND s.expires_at > NOW() LIMIT 1` : []; return json(response, 200, { user: rows[0] ?? null }); }
      return next();
    } catch (error) { if ((error as { code?: string }).code === '23505') return json(response, 409, { message: 'That username, email, or phone is already registered.' }); console.error(error); return json(response, 500, { message: 'Authentication request failed.' }); }
  }); } };
}
