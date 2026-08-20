import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { authApiPlugin } from './server/auth';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, projectRoot, '');
  return { root: projectRoot, plugins: [react(), authApiPlugin(env.DATABASE_URL)], server: { host: '0.0.0.0', port: 5173 }, preview: { host: '0.0.0.0', port: 4173 } };
});
