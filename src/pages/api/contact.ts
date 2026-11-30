import type { APIRoute } from 'astro';
import { clientIp, countryOf, ensureSchema, getEnv, json, throttled } from '../../lib/server';

export const prerender = false;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const POST: APIRoute = async ({ request, locals }) => {
	const ip = clientIp(request);
	if (throttled(`contact:${ip}`, 3, 10 * 60_000)) return json({ error: 'Too many messages, try again later.' }, 429);

	let b: Record<string, string>;
	try { b = await request.json(); } catch { return json({ error: 'Bad request' }, 400); }
	if (b.website) return json({ ok: true }); // honeypot: bots fill this hidden field

	const name = String(b.name ?? '').trim().slice(0, 120);
	const email = String(b.email ?? '').trim().slice(0, 200);
	const message = String(b.message ?? '').trim().slice(0, 4000);
	if (!name || !EMAIL.test(email) || message.length < 5) return json({ error: 'Please fill in all fields.' }, 400);

	const env = getEnv(locals);
	if (env.TURNSTILE_SECRET) {
		const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
			method: 'POST',
			body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: String(b.token ?? ''), remoteip: ip }),
		});
		const v = (await r.json()) as { success?: boolean };
		if (!v.success) return json({ error: 'Captcha failed.' }, 400);
	}
	if (!env.DB) return json({ error: 'Messages are not enabled yet.' }, 503);
	try {
		await ensureSchema(env.DB);
		await env.DB.prepare('INSERT INTO messages (name, email, message, country) VALUES (?1, ?2, ?3, ?4)')
			.bind(name, email, message, countryOf(request)).run();
		return json({ ok: true });
	} catch (e) {
		console.error('contact insert failed', e);
		return json({ error: 'Could not save message.' }, 500);
	}
};
