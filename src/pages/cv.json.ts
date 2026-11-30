import * as cv from '../data/cv';

// Machine-readable version of the CV: /cv.json
export const GET = () =>
	new Response(JSON.stringify(cv, null, 2), {
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	});
