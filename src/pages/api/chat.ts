import type { APIRoute } from 'astro';
import { cvs } from '../../data';
import { systemPrompt, fallbackAnswer } from '../../lib/chat';
import { clientIp, getEnv, json, throttled } from '../../lib/server';

export const prerender = false;
// Tried in order, so one deprecated model never takes the chat down.
const MODELS = ['@cf/meta/llama-3.1-8b-instruct-fp8', '@cf/meta/llama-3.2-3b-instruct', '@cf/meta/llama-3.3-70b-instruct-fp8-fast'];

export const POST: APIRoute = async ({ request, locals }) => {
	if (throttled(`chat:${clientIp(request)}`, 12, 60_000)) return json({ error: 'Too many requests, slow down.' }, 429);

	let body: { messages?: { role: string; content: string }[]; lang?: string };
	try { body = await request.json(); } catch { return json({ error: 'Bad request' }, 400); }

	const lang = body.lang === 'pt' ? 'pt' : 'en';
	const cv = cvs[lang];
	// Keep only the last few plain user/assistant turns, with a hard length cap.
	const history = (body.messages ?? [])
		.filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
		.slice(-6)
		.map((m) => ({ role: m.role as 'user' | 'assistant', content: m.content.slice(0, 500) }));
	const last = history.filter((m) => m.role === 'user').at(-1);
	if (!last) return json({ error: 'No question' }, 400);

	const { AI } = getEnv(locals);
	let aiError = AI ? '' : 'no AI binding';
	if (AI) {
		for (const model of MODELS) {
			try {
				const out = (await AI.run(model as keyof AiModels, {
					messages: [{ role: 'system', content: systemPrompt(cv, lang) }, ...history],
					max_tokens: 350,
				} as never)) as { response?: string };
				if (out?.response) return json({ reply: out.response.trim(), source: 'ai' });
			} catch (e) {
				console.error(`Workers AI model ${model} failed`, e);
				aiError = String(e instanceof Error ? e.message : e).slice(0, 200);
			}
		}
	}
	return json({ reply: fallbackAnswer(last.content, cv), source: 'fallback', aiError });
};
