import type { Lang } from './types';

// Selected work. Descriptions are based on what is actually in each repository.
export interface Work {
	name: Record<Lang, string>;
	kind: Record<Lang, string>;
	year: string;
	summary: Record<Lang, string>;
	stack: string[];
	repo: string;
}

export const work: Work[] = [
	{
		name: { en: 'AI email platform', pt: 'Plataforma de email com IA' },
		kind: { en: "Bachelor's degree project", pt: 'Projeto de licenciatura' },
		year: '2025',
		summary: {
			en: 'A web app for managing email with AI. It summarises messages, drafts replies, corrects grammar and searches by meaning instead of keywords. React and Material UI on the front end, Node.js and Express behind it, and small Flask services running Hugging Face models.',
			pt: 'Uma aplicação web para gerir email com IA. Resume mensagens, sugere respostas, corrige gramática e pesquisa pelo significado em vez de palavras-chave. React e Material UI no front end, Node.js e Express por trás, e pequenos serviços Flask com modelos Hugging Face.',
		},
		stack: ['React', 'Material UI', 'Node.js', 'Express', 'Flask', 'Hugging Face'],
		repo: 'https://github.com/Mdisomchik/Licenta_last',
	},
	{
		name: { en: 'Gmail and Calendar manager', pt: 'Gestor de Gmail e Calendário' },
		kind: { en: 'Personal project', pt: 'Projeto pessoal' },
		year: '2025',
		summary: {
			en: 'A React app where you sign in with Google, read and send Gmail messages, and see your Google Calendar events, built on the Gmail and Calendar APIs.',
			pt: 'Uma aplicação React onde se entra com a conta Google, se leem e enviam mensagens do Gmail e se veem os eventos do Google Calendar, construída sobre as APIs do Gmail e do Calendar.',
		},
		stack: ['React', 'Google OAuth', 'Gmail API', 'Calendar API'],
		repo: 'https://github.com/Mdisomchik/google-mng-app',
	},
	{
		name: { en: 'Mobile app with sign-in and dashboard', pt: 'Aplicação móvel com login e painel' },
		kind: { en: 'Personal project', pt: 'Projeto pessoal' },
		year: '2025',
		summary: {
			en: 'A mobile app built with Expo and React Native in TypeScript. Users sign in through Clerk or Google and land on a dashboard screen.',
			pt: 'Uma aplicação móvel feita com Expo e React Native em TypeScript. Os utilizadores entram através do Clerk ou do Google e chegam a um ecrã de painel.',
		},
		stack: ['Expo', 'React Native', 'TypeScript', 'Clerk'],
		repo: 'https://github.com/Mdisomchik/smm-app',
	},
	{
		name: { en: 'Company car fleet manager', pt: 'Gestor da frota automóvel de uma empresa' },
		kind: { en: 'University course project', pt: 'Projeto de unidade curricular' },
		year: '2024',
		summary: {
			en: 'A web app for managing the cars of a company. Users can filter the list, editors can add, change and delete cars. Passwords are hashed with BCrypt and the two roles are enforced with Spring Security.',
			pt: 'Uma aplicação web para gerir os automóveis de uma empresa. Os utilizadores podem filtrar a lista e os editores podem adicionar, alterar e apagar carros. As palavras-passe usam BCrypt e os dois papéis são aplicados com Spring Security.',
		},
		stack: ['Java', 'Spring Boot', 'Spring Security', 'Thymeleaf', 'MySQL'],
		repo: 'https://github.com/Mdisomchik/CRUD_app',
	},
];
