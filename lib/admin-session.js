import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
});

const SESSION_PREFIX = 'admin_session:';
const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7; 

// Token acak 32 byte (64 karakter hex) memakai Web Crypto bawaan.
// Sengaja tidak memakai modul 'crypto' milik Node, karena file ini juga dipakai
// middleware.js yang berjalan di Edge Runtime (sebelumnya memunculkan peringatan di terminal).
function buatTokenAcak() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function createAdminSession() {
  const token = buatTokenAcak();
  await redis.set(`${SESSION_PREFIX}${token}`, {
    createdAt: new Date().toISOString(),
  }, { ex: SESSION_DURATION_SECONDS });
  return token;
}

export async function isValidAdminSession(token) {
  if (!token) return false;
  const data = await redis.get(`${SESSION_PREFIX}${token}`);
  return data !== null;
}

export async function revokeAdminSession(token) {
  if (!token) return;
  await redis.del(`${SESSION_PREFIX}${token}`);
}