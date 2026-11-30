import { en } from '../data/cv.en';
import { pt } from '../data/cv.pt';
import { site } from '../data/site';

// Machine-readable CV: /cv.json  (UI strings contain functions, so they are left out)
const strip = ({ ui, ...rest }: typeof en) => rest;
export const GET = () =>
	new Response(JSON.stringify({ contact: { email: site.email, github: site.github, linkedin: site.linkedin }, en: strip(en), pt: strip(pt) }, null, 2), {
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	});
