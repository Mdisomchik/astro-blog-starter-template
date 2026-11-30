export type Lang = 'en' | 'pt';
export type TagId =
	| 'leadership' | 'pm' | 'ngo' | 'sap' | 'devops' | 'netlinux' | 'security' | 'research' | 'design';
export const TAG_IDS: TagId[] = ['leadership', 'pm', 'ngo', 'sap', 'devops', 'netlinux', 'security', 'research', 'design'];

export interface Role {
	title: string; org: string; period: string; summary?: string;
	highlights: string[]; tags: TagId[]; current?: boolean;
}
export interface Project { title: string; period: string; role: string; tags: TagId[]; }

export interface UI {
	nav: { about: string; experience: string; projects: string; skills: string; education: string; contact: string; notes: string };
	getInTouch: string; savePdf: string; all: string; filterLabel: string;
	matching: (n: number) => string;
	experienceTitle: string; projectsTitle: string; githubTitle: string; githubLoading: string;
	skillsTitle: string; languagesTitle: string; educationTitle: string; contactTitle: string;
	current: string; research: string; preparedFor: (c: string) => string; lang: string; langHref: string; theme: string;
	footerTip: string; cvJson: string; printNote: string;
	skip: string; copyEmail: string; copied: string; showLabel: string; routeLabel: string; routeNow: string; writeInstead: string; allProjectsOnGithub: string;
	chat: { open: string; title: string; placeholder: string; send: string; hello: string; suggestions: string[]; error: string; thinking: string };
	form: { name: string; email: string; message: string; send: string; sent: string; error: string; intro: string };
}

export interface CV {
	lang: Lang;
	profile: { name: string; title: string; tagline: string; statement: string; location: string; about: string; stats: { value: string; label: string }[] };
	route: { place: string; when: string; note: string; current?: boolean }[];
	tagLabels: Record<TagId, string>;
	experience: Role[];
	projects: Project[];
	research: { title: string; period: string; highlights: string[]; tags: TagId[] };
	courses: { title: string; where: string; period: string; highlights: string[]; tags: TagId[] }[];
	education: { school: string; degree: string; period: string }[];
	skills: { category: string; items: string[] }[];
	languages: { name: string; level: string; pct: number }[];
	ui: UI;
}
