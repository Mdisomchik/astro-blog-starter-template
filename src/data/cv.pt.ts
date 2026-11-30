import type { CV } from './types';

// Portuguese version. Machine-assisted translation: please proofread before sending to employers.
export const pt: CV = {
	lang: 'pt',
	profile: {
		name: 'Maxim Capinus',
		title: 'Estudante de Engenharia e Ciências da Computação',
		tagline: 'A ligar equipas técnicas aos objetivos dos projetos.',
		statement: 'Trabalho entre as equipas técnicas e os objetivos dos projetos. Na BEST acompanho 82 grupos de estudantes em 32 países; na vertente técnica tenho formação em SAP S/4HANA, ferramentas DevOps e redes ao nível CCNA.',
		location: 'Lisboa, Portugal',
		about:
			'Estudante de Informática motivado e adaptável, com vasta experiência de liderança internacional na Board of European Students of Technology (BEST). Complemento-a com competências técnicas práticas em sistemas Linux, cibersegurança e SAP, e destaco-me na ligação entre equipas técnicas e objetivos de projeto. Procuro oportunidades para aplicar a minha combinação de liderança, comunicação e competência técnica.',
		stats: [
			{ value: '82', label: 'Grupos locais acompanhados' },
			{ value: '32', label: 'Países europeus' },
			{ value: '4', label: 'Projetos geridos' },
			{ value: '4', label: 'Línguas' },
		],
	},
	route: [
		{ place: 'Moldávia', when: '2021', note: 'Ano preparatório na Universidade Técnica da Moldávia' },
		{ place: 'Timișoara', when: '2022', note: 'Licenciatura e agora mestrado na Politehnica; BEST Timisoara desde 10/2022' },
		{ place: 'Praga', when: '08/2023', note: 'Curso de modelação e impressão 3D, Czech Technical University' },
		{ place: 'Cracóvia', when: '09/2023', note: 'Curso de cibersegurança, AGH University' },
		{ place: 'Turim', when: '2025', note: 'CleanTech Academy, Politecnico di Torino' },
		{ place: 'Lisboa', when: '2026', note: 'Erasmus+ com o Instituto Politécnico de Coimbra', current: true },
	],
	tagLabels: {
		leadership: 'Liderança', pm: 'Gestão de Projetos', ngo: 'ONG e Consultoria', sap: 'SAP e Empresarial',
		devops: 'DevOps e Cloud', netlinux: 'Redes e Linux', security: 'Segurança', research: 'Investigação', design: 'Design e Prototipagem',
	},
	experience: [
		{
			title: 'Vice-Presidente para o Apoio aos Grupos Locais', org: 'BEST AISBL', period: '06/2025 – 06/2026', current: true,
			summary: 'Board of European Students of Technology, uma ONG de estudantes de STEM.',
			highlights: [
				'Acompanhamento de 82 grupos locais da BEST em 32 países europeus',
				'Planeamento estratégico da ONG de estudantes de STEM',
				'Gestão de equipas internacionais',
				'Consultoria e planeamento estratégico para ONG',
			],
			tags: ['leadership', 'ngo', 'pm'],
		},
		{
			title: 'Consultor Internacional de ONG', org: 'BEST AISBL', period: '01/2025 – Presente', current: true,
			highlights: [
				'Apoio a projetos, parcerias e iniciativas de cooperação de ONG internacionais',
				'Contributo para o desenvolvimento de projetos, redação de propostas e identificação de oportunidades de financiamento',
				'Apoio ao envolvimento de partes interessadas, ao networking internacional e à coordenação de iniciativas colaborativas',
				'Contributo para o planeamento estratégico alinhado com os objetivos da organização e prioridades de desenvolvimento internacional',
			],
			tags: ['ngo', 'leadership'],
		},
		{
			title: 'Consultoria e Desenvolvimento SAP', org: 'MHP – Uma Empresa Porsche (programa 360)', period: '04/2025 – 07/2025',
			highlights: [
				'Formação de base em SAP S/4HANA, SAP BTP e fluxos de negócio empresariais',
				'Compreensão estrutural da arquitetura ABAP e de padrões de integração de UI',
				'Metodologias ágeis de gestão de projetos através de casos de estudo de consultoria',
			],
			tags: ['sap', 'pm'],
		},
		{
			title: 'Conselheiro Regional', org: 'BEST AISBL', period: '06/2024 – 06/2025',
			highlights: ['Gestão de projetos de eventos internacionais', 'Acompanhamento e apoio aos grupos locais da BEST'],
			tags: ['leadership', 'pm', 'ngo'],
		},
		{
			title: 'Estágio de Verão – Introdução a DevOps', org: 'IBM', period: '06/2024 – 08/2024',
			highlights: [
				'Controlo de versões: Git (configuração ao nível do projeto)',
				'Cloud e contentorização: Docker (criação e publicação de imagens)',
				'Fundamentos de computação em cloud',
				'Linux: Rocky Linux (comandos básicos)',
				'CI/CD: Jenkins (configuração e utilização)',
			],
			tags: ['devops', 'netlinux'],
		},
		{
			title: 'Coordenador de Recursos Humanos', org: 'BEST Timisoara', period: '06/2023 – 06/2024',
			highlights: [
				'Recrutamento, integração, mentoria e comunicação',
				'Resolução de conflitos, organização de formações e planeamento estratégico',
			],
			tags: ['leadership'],
		},
		{
			title: 'Estágio de Verão', org: 'Associação "Savnet Training Center"', period: '07/2023 – 09/2023',
			summary: 'CCNAv7: Introduction to Networks (Cisco, 2023) · Linux Essentials (NDG / LPI, 2023)',
			highlights: [
				'Configuração e resolução de problemas em switches, routers e dispositivos finais, com endereçamento IPv4/IPv6 e routing estático',
				'Proteção da comunicação de rede com SSH e Listas de Controlo de Acesso, aplicando boas práticas de segurança em pequenas redes e routing inter-VLAN',
				'Administração de sistemas Linux básicos, incluindo gestão de acessos de utilizadores/grupos e permissões de ficheiros',
			],
			tags: ['netlinux', 'security'],
		},
	],
	projects: [
		{ title: 'BEST Course in Summer Timisoara', period: '11/2023 – 08/2024', role: 'Gestor de Projeto', tags: ['pm', 'leadership'] },
		{ title: 'MathWorks Hackathon', period: '03/2025 – 06/2025', role: 'Gestor de Projeto', tags: ['pm', 'leadership'] },
		{ title: 'International IT Train Shop', period: '05/2025 – 09/2025', role: 'Gestor de Projeto', tags: ['pm', 'leadership'] },
		{ title: 'Regional Meeting', period: '07/2025 – 11/2025', role: 'Gestor de Projeto', tags: ['pm', 'leadership'] },
	],
	research: {
		title: 'Educação em Engenharia na Era da IA e da Transformação Digital',
		period: '08/2025 – Presente',
		highlights: [
			'Conceção e facilitação de sessões de investigação sobre como a IA está a transformar o ensino da engenharia',
			'Construção de instrumentos de medição individuais e transformação dos resultados em recomendações institucionais hierarquizadas',
		],
		tags: ['research'],
	},
	courses: [
		{
			title: 'Curso de Cibersegurança', where: 'AGH University of Kraków, Polónia', period: '09/2023',
			highlights: [
				'Técnicas de ciberataque mais comuns e métodos usados para explorar sistemas e redes',
				'Controlos de segurança, estratégias de mitigação de riscos e boas práticas de proteção de ativos digitais',
				'Deteção de ameaças, resposta a incidentes e medidas de segurança defensiva',
			],
			tags: ['security'],
		},
		{
			title: 'Curso de Modelação e Impressão 3D', where: 'Czech Technical University in Prague, República Checa', period: '08/2023',
			highlights: [
				'Principais métodos, materiais e fluxos de produção de impressão 3D usados na indústria',
				'Fundamentos de modelação 3D e preparação de modelos para impressão',
				'Aplicações industriais em engenharia, fabrico e desenvolvimento de produto',
			],
			tags: ['design'],
		},
	],
	education: [
		{ school: 'Instituto Politécnico de Coimbra', degree: 'Mestrado em Engenharia Informática (Erasmus+)', period: '09/2026 – Presente' },
		{ school: 'Universidade Politehnica de Timisoara', degree: 'Mestrado em Robótica, Inteligência Artificial e Sistemas Autónomos', period: '2025 – Presente' },
		{ school: 'Universidade Politehnica de Timisoara', degree: 'Licenciatura em Automação e Computadores, Informática', period: '2022 – 2025' },
		{ school: 'Politecnico di Torino', degree: 'CleanTech Academy (extracurricular)', period: '04/2025 – 09/2025' },
		{ school: 'Universidade Técnica da Moldávia', degree: 'Ano Preparatório', period: '2021 – 2022' },
	],
	skills: [
		{ category: 'Desenvolvimento', items: ['POO', 'C', 'C++', 'C#', 'JavaScript', 'CSS', 'Sistemas Embebidos'] },
		{ category: 'Bases de Dados', items: ['PL/SQL', 'Bases de dados relacionais', 'Conceitos Oracle', 'Otimização de consultas'] },
		{ category: 'Empresarial e Cloud', items: ['SAP BTP', 'Arquitetura ABAP', 'S/4HANA', 'Docker', 'Jenkins (CI/CD)', 'Fundamentos de cloud', 'Git/GitHub'] },
		{ category: 'Sistemas e Redes', items: ['Rocky Linux', 'Administração de sistemas', 'Cisco Routing & Switching (CCNA)', 'Segurança de redes'] },
		{ category: 'Consultoria e Liderança', items: ['Gestão de equipas internacionais', 'Planeamento estratégico', 'Facilitação transfronteiriça', 'Planeamento estratégico de ONG', 'Análise SWOT'] },
		{ category: 'Design e Prototipagem', items: ['Modelação/impressão 3D', 'Adobe Illustrator', 'Canva'] },
	],
	languages: [
		{ name: 'Russo', level: 'Nativo', pct: 100 },
		{ name: 'Inglês', level: 'Fluente', pct: 90 },
		{ name: 'Romeno', level: 'Fluente', pct: 90 },
		{ name: 'Português', level: 'A2', pct: 30 },
	],
	ui: {
		nav: { about: 'Sobre', experience: 'Experiência', projects: 'Projetos', skills: 'Competências', education: 'Formação', contact: 'Contacto', notes: 'Notas' },
		getInTouch: 'Enviar email', savePdf: 'Guardar em PDF', all: 'Tudo', filterLabel: 'Filtrar por área',
		matching: (n) => `${n} ${n === 1 ? 'resultado' : 'resultados'}`,
		experienceTitle: 'Experiência e áreas de foco', projectsTitle: 'Projetos, investigação e cursos', githubTitle: 'Últimos no GitHub',
		githubLoading: 'A carregar repositórios…', skillsTitle: 'Competências', languagesTitle: 'Línguas', educationTitle: 'Formação', contactTitle: 'Contacto',
		current: 'Atual', research: 'Investigação', preparedFor: (c) => `Preparado para ${c}`, lang: 'EN', langHref: '/', theme: 'Alternar modo escuro',
		footerTip: 'Dica: partilhe uma vista à medida, por exemplo', cvJson: 'CV em JSON',
		printNote: 'Portefólio completo: ',
		skip: 'Saltar para o conteúdo', copyEmail: 'Copiar email', copied: 'Copiado', showLabel: 'Mostrar', routeLabel: 'Onde estudei e me formei', routeNow: 'Agora', writeInstead: 'Enviar uma mensagem', allProjectsOnGithub: 'Todos os repositórios no GitHub',
		chat: {
			open: 'Pergunte sobre o Maxim', title: 'Pergunte sobre o Maxim', placeholder: 'ex.: O Maxim tem experiência com SAP?', send: 'Enviar',
			hello: 'Olá! Sou um assistente de IA que responde a perguntas sobre o Maxim usando apenas o seu CV. O que gostaria de saber?',
			suggestions: ['Qual é a sua experiência de liderança?', 'Tem experiência com SAP?', 'Que línguas fala?', 'O que está a estudar?'],
			error: 'Desculpe, algo correu mal. Tente novamente ou envie email ao Maxim.', thinking: 'A pensar…',
		},
		form: {
			name: 'O seu nome', email: 'O seu email', message: 'Mensagem', send: 'Enviar mensagem', sent: 'Obrigado! A sua mensagem foi enviada.',
			error: 'Não foi possível enviar. Envie-me um email diretamente.', intro: 'Prefere um formulário? Envie uma mensagem aqui:',
		},
	},
};
