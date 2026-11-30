import { en } from './cv.en';
import { pt } from './cv.pt';
import type { CV, Lang } from './types';

export const cvs: Record<Lang, CV> = { en, pt };
export const getCV = (lang: Lang): CV => cvs[lang];
export * from './types';
export { site } from './site';
export { targets, targetBySlug } from './targets';
export { work } from './work';
export { copy } from './copy';
