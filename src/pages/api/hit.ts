import type { APIRoute } from 'astro';
import { clientIp, countryOf, ensureSchema, getEnv, json, throttled } from '../../lib/server';

export const prerender = false;

// Privacy-friendly visit counter: no cookies, no IP stored, just path/language/company/country.
export const POST: APIRoute = async ({ request, locals }) => {
	const { DB } = getEnv(locals);
	if (!DB || throttled(`hit:${clientIp(request)}`, 30, 60_000)) return json({ ok: true });
	try {
		const b = (await request.json()) as Record<string, string>;
		const clean = (v: unknown, n: number) => (typeof v === 'string' && v ? v.slice(0, n) : null);
		await ensureSchema(DB);
		await DB.prepare('INSERT INTO visits (path, lang, company, country) VALUES (?1, ?2, ?3, ?4)')
			.bind(clean(b.path, 200) ?? '/', clean(b.lang, 5), clean(b.company, 80), countryOf(request)).run();
	} catch (e) {
		console.error('hit failed', e);
	}
	return json({ ok: true });
};
