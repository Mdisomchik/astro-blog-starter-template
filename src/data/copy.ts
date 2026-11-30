import type { Lang } from './types';

// Copy for the personal parts of the page. Written for Maxim; he should proofread it.
export interface Copy {
	hi: string; lede: string; lookTitle: string; look: string;
	askTitle: string; askHint: string; askPlaceholder: string; askSend: string;
	factsTitle: string; facts: string[]; workTitle: string; workIntro: string; viewCode: string;
	managedTitle: string; researchTitle: string; allRepos: string; tileLabel: string; newTab: string;
}
export const copy: Record<Lang, Copy> = {
	en: {
		hi: "Hi, I'm",
		lede: "I'm a computer science and robotics student, living in Lisbon. I like the space between technical teams and what a project is trying to achieve, and I've spent the last few years working in it.",
		lookTitle: "What I'm looking for",
		look: "A full-time job in IT, engineering or consulting, in Lisbon or remote. I do best in small teams where people are trusted to work things out, and where I can use both the technical side (SAP, DevOps, networking) and the organising side (I've run groups of student volunteers across Europe).",
		askTitle: 'Ask my CV',
		askHint: 'An AI assistant that answers only from my CV. If the CV does not say, it tells you.',
		askPlaceholder: 'What has he done with SAP?',
		askSend: 'Ask',
		factsTitle: 'Short version',
		facts: [
			'Lives in Lisbon',
			'Studied in Moldova, Romania and Portugal, with short courses in Prague, Kraków and Turin',
			"Master's in Robotics, AI and Autonomous Systems, finishing on Erasmus+ in Portugal",
			'Speaks Russian, English and Romanian; learning Portuguese (A2)',
		],
		workTitle: 'Things I built',
		workIntro: 'Each one has its code on GitHub.',
		viewCode: 'Code on GitHub',
		managedTitle: 'Projects I managed',
		researchTitle: 'Research and courses',
		allRepos: 'Everything else on GitHub',
		tileLabel: 'In numbers',
		newTab: 'opens in a new tab',
	},
	pt: {
		hi: 'Olá, sou o',
		lede: 'Sou estudante de informática e robótica e vivo em Lisboa. Gosto do espaço entre as equipas técnicas e aquilo que um projeto quer alcançar, e é aí que tenho trabalhado nos últimos anos.',
		lookTitle: 'O que procuro',
		look: 'Um emprego a tempo inteiro em TI, engenharia ou consultoria, em Lisboa ou remoto. Dou-me melhor em equipas pequenas onde há confiança para resolver as coisas, e onde posso usar tanto a parte técnica (SAP, DevOps, redes) como a de organização (já giri grupos de voluntários estudantes por toda a Europa).',
		askTitle: 'Pergunte ao meu CV',
		askHint: 'Um assistente de IA que responde apenas com base no meu CV. Se o CV não disser, ele avisa.',
		askPlaceholder: 'O que fez com SAP?',
		askSend: 'Perguntar',
		factsTitle: 'Em resumo',
		facts: [
			'Vive em Lisboa',
			'Estudou na Moldávia, na Roménia e em Portugal, com cursos curtos em Praga, Cracóvia e Turim',
			'Mestrado em Robótica, IA e Sistemas Autónomos, a concluir em Portugal com Erasmus+',
			'Fala russo, inglês e romeno; está a aprender português (A2)',
		],
		workTitle: 'O que construí',
		workIntro: 'Cada um tem o código no GitHub.',
		viewCode: 'Código no GitHub',
		managedTitle: 'Projetos que giri',
		researchTitle: 'Investigação e cursos',
		allRepos: 'O resto no GitHub',
		tileLabel: 'Em números',
		newTab: 'abre noutro separador',
	},
};
