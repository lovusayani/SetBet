import { readFile } from 'node:fs/promises';
import { neon } from '@neondatabase/serverless';

const databaseUrl = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
if (!databaseUrl) throw new Error('DATABASE_URL or DATABASE_URL_UNPOOLED is required.');
const sql = neon(databaseUrl);
const migration = await readFile(new URL('../server/schema.sql', import.meta.url), 'utf8');
for (const statement of migration.split(';').map((part) => part.trim()).filter(Boolean)) await sql.query(statement);
console.log('SetBet auth schema is ready.');
