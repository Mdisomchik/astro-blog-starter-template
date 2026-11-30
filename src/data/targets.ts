import type { Lang, TagId } from './types';

// Tailored landing pages: /for/<slug>  (add ?company=Name to greet a specific employer)
export interface Target {
	slug: string;
	focus: TagId;
	headline: Record<Lang, string>;
	blurb: Record<Lang, string>;
}

export const targets: Target[] = [
	{
		slug: 'sap-consulting', focus: 'sap',
		headline: { en: 'SAP & enterprise consulting', pt: 'Consultoria SAP e sistemas empresariais' },
		blurb: {
			en: 'SAP S/4HANA, BTP and ABAP foundations from the MHP (a Porsche company) 360 programme, plus agile consulting case work.',
			pt: 'Bases de SAP S/4HANA, BTP e ABAP do programa 360 da MHP (uma empresa Porsche), com casos práticos de consultoria ágil.',
		},
	},
	{
		slug: 'devops', focus: 'devops',
		headline: { en: 'DevOps & cloud', pt: 'DevOps e cloud' },
		blurb: {
			en: 'Git, Docker, Jenkins CI/CD and Linux from the IBM DevOps internship. This site itself runs on Cloudflare Workers.',
			pt: 'Git, Docker, Jenkins CI/CD e Linux do estágio de DevOps na IBM. Este site corre em Cloudflare Workers.',
		},
	},
	{
		slug: 'ngo-consulting', focus: 'ngo',
		headline: { en: 'NGO & strategic consulting', pt: 'Consultoria estratégica e ONG' },
		blurb: {
			en: 'International NGO consulting, partnerships, proposals and strategic planning across 32 European countries.',
			pt: 'Consultoria internacional para ONG, parcerias, propostas e planeamento estratégico em 32 países europeus.',
		},
	},
	{
		slug: 'leadership', focus: 'leadership',
		headline: { en: 'International leadership', pt: 'Liderança internacional' },
		blurb: {
			en: 'Vice President at BEST AISBL, overseeing 82 local groups, with a background in HR, mentoring and team management.',
			pt: 'Vice-Presidente na BEST AISBL, a acompanhar 82 grupos locais, com experiência em RH, mentoria e gestão de equipas.',
		},
	},
	{
		slug: 'networking', focus: 'netlinux',
		headline: { en: 'Networking, Linux & security', pt: 'Redes, Linux e segurança' },
		blurb: {
			en: 'CCNA-level routing and switching, Linux administration and cybersecurity coursework.',
			pt: 'Routing e switching ao nível CCNA, administração Linux e formação em cibersegurança.',
		},
	},
];

export const targetBySlug = (s: string) => targets.find((t) => t.slug === s);
