// Shared origin allowlist for Stripe redirect URLs.

const STATIC_ALLOWLIST = new Set<string>([
  'https://medborgarprovet.se',
  'https://www.medborgarprovet.se',
  'http://localhost:8081',
]);

export function safeOrigin(req: Request): string {
  const fallback = (Deno.env.get('APP_URL') ?? 'https://medborgarprovet.se').replace(/\/$/, '');
  const raw = req.headers.get('origin') ?? '';
  const extra = (Deno.env.get('ALLOWED_ORIGINS') ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (!raw) return fallback;
  if (STATIC_ALLOWLIST.has(raw) || extra.includes(raw)) return raw;
  try {
    const u = new URL(raw);
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return fallback;
    if (u.hostname === 'localhost') return raw;
  } catch {
    // fall through
  }
  return fallback;
}
