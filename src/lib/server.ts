// Helpers shared by the API routes. Every binding is optional so the site still works without it.
export interface AppEnv {
	AI?: Ai;
	DB?: D1Database;
	TURNSTILE_SECRET?: string;
}

export const getEnv = (locals: unknown): AppEnv => (locals as { runtime?: { env?: AppEnv } })?.runtime?.env ?? {};

export const json = (data: unknown, status = 200) =>
	new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

let ready = false;
export async function ensureSchema(db: D1Database) {
	if (ready) return;
	await db.batch([
		db.prepare(`CREATE TABLE IF NOT EXISTS messages (
			id INTEGER PRIMARY KEY AUTOINCREMENT, created_at TEXT NOT NULL DEFAULT (datetime('now')),
			name TEXT NOT NULL, email TEXT NOT NULL, message TEXT NOT NULL, country TEXT)`),
		db.prepare(`CREATE TABLE IF NOT EXISTS visits (
			id INTEGER PRIMARY KEY AUTOINCREMENT, created_at TEXT NOT NULL DEFAULT (datetime('now')),
			path TEXT NOT NULL, lang TEXT, company TEXT, country TEXT)`),
	]);
	ready = true;
}

// Best-effort per-isolate throttle (not a security boundary, just stops casual abuse).
const hits = new Map<string, number[]>();
export function throttled(key: string, limit: number, windowMs: number) {
	const now = Date.now();
	const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
	recent.push(now);
	hits.set(key, recent);
	if (hits.size > 500) hits.clear();
	return recent.length > limit;
}

export const clientIp = (r: Request) => r.headers.get('CF-Connecting-IP') ?? 'unknown';
export const countryOf = (r: Request) => (r as Request & { cf?: { country?: string } }).cf?.country ?? r.headers.get('CF-IPCountry') ?? null;
