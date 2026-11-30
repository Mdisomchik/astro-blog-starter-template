import type { Lang } from './types';

// Extra copy for the personal parts of the page.
export const copy: Record<Lang, {
	hi: string; lede: string; askTitle: string; askHint: string; askPlaceholder: string; askSend: string;
	factsTitle: string; facts: string[]; workTitle: string; workIntro: string; viewCode: string;
	managedTitle: string; researchTitle: string; allRepos: string; tileLabel: string; levelLabel: string;
}> = {
	en: {
		hi: "Hi, I'm Maxim.",
		lede: "I'm a computer science and engineering student in Lisbon. I like the space between technical teams and the goals of a project, and I've spent the last few years working in it: leading student groups across Europe, and training in SAP, DevOps and networking.",
		askTitle: 'Ask my CV a question',
		askHint: 'An AI assistant answers from my CV only. If it does not know, it says so.',
		askPlaceholder: 'For example: what has he done with SAP?',
		askSend: 'Ask',
		factsTitle: 'Quick facts',
		facts: [
			'Lives in Lisbon, Portugal',
			'Studied in Moldova, Romania and Portugal, with short courses in Prague, Kraków and Turin',
			'Master’s in Robotics, AI and Autonomous Systems, now on Erasmus+ at Coimbra',
			'Speaks Russian, English and Romanian, and is learning Portuguese (A2)',
		],
		workTitle: 'Selected work',
		workIntro: 'Things I built, with the code on GitHub.',
		viewCode: 'View code on GitHub',
		managedTitle: 'Projects I managed',
		researchTitle: 'Research and courses',
		allRepos: 'All repositories on GitHub',
		tileLabel: 'At a glance',
		levelLabel: 'Level',
	},
	pt: {
		hi: 'Olá, sou o Maxim.',
		lede: 'Sou estudante de engenharia e ciências da computação em Lisboa. Gosto do espaço entre as equipas técnicas e os objetivos de um projeto, e é aí que tenho trabalhado: a liderar grupos de estudantes pela Europa e a formar-me em SAP, DevOps e redes.',
		askTitle: 'Faça uma pergunta ao meu CV',
		askHint: 'Um assistente de IA responde apenas com base no meu CV. Se não souber, diz que não sabe.',
		askPlaceholder: 'Por exemplo: o que fez com SAP?',
		askSend: 'Perguntar',
		factsTitle: 'Em poucas linhas',
		facts: [
			'Vive em Lisboa, Portugal',
			'Estudou na Moldávia, na Roménia e em Portugal, com cursos curtos em Praga, Cracóvia e Turim',
			'Mestrado em Robótica, IA e Sistemas Autónomos, agora em Erasmus+ em Coimbra',
			'Fala russo, inglês e romeno, e está a aprender português (A2)',
		],
		workTitle: 'Trabalhos selecionados',
		workIntro: 'Coisas que construí, com o código no GitHub.',
		viewCode: 'Ver código no GitHub',
		managedTitle: 'Projetos que giri',
		researchTitle: 'Investigação e cursos',
		allRepos: 'Todos os repositórios no GitHub',
		tileLabel: 'Em números',
		levelLabel: 'Nível',
	},
};
