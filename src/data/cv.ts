// Single source of truth for the whole portfolio.
// Edit this file and the site (and /cv.json) update automatically.

export type Tag =
	| 'Leadership'
	| 'Project Management'
	| 'NGO & Consulting'
	| 'SAP & Enterprise'
	| 'DevOps & Cloud'
	| 'Networking & Linux'
	| 'Security'
	| 'Research'
	| 'Design & Making';

export interface Role {
	title: string;
	org: string;
	period: string;
	location?: string;
	summary?: string;
	highlights: string[];
	tags: Tag[];
	current?: boolean;
}

export const profile = {
	name: 'Maxim Capinus',
	title: 'Computer Science & Engineering Student',
	tagline: 'Bridging technical teams and project goals.',
	location: 'Lisbon, Portugal',
	email: 'maximcapinus@gmail.com',
	github: 'https://github.com/Mdisomchik',
	linkedin: 'https://www.linkedin.com/in/maxim-capinus-08ba4a297/',
	photo: '/photo.jpg',
	cvFile: '', // e.g. '/Maxim_CV.pdf' once the PDF is placed in /public
	about:
		'A driven and adaptable Computer Science student with extensive international leadership experience for the Board of European Students of Technology (BEST). Complemented by practical technical skills in Linux systems, cybersecurity, and SAP, I excel at bridging the gap between technical teams and project goals. Seeking opportunities to leverage my unique blend of leadership, communication, and technical acumen.',
	stats: [
		{ value: '82', label: 'Local groups overseen' },
		{ value: '32', label: 'European countries' },
		{ value: '4', label: 'Projects managed' },
		{ value: '4', label: 'Languages' },
	],
};

export const experience: Role[] = [
	{
		title: 'Vice President for Local Group Support',
		org: 'BEST AISBL',
		period: '06/2025 – 06/2026',
		current: true,
		summary: 'Board of European Students of Technology, a STEM students NGO.',
		highlights: [
			'Overseeing 82 Local BEST Groups in 32 European countries',
			'Strategic planning for the STEM Students NGO',
			'International team management',
			'NGO consulting and strategic planning',
		],
		tags: ['Leadership', 'NGO & Consulting', 'Project Management'],
	},
	{
		title: 'International NGOs Consultant',
		org: 'BEST AISBL',
		period: '01/2025 – Present',
		current: true,
		highlights: [
			'Support international NGO projects, partnerships and cooperation initiatives',
			'Contribute to project development, proposal writing and identification of funding opportunities',
			'Assist in stakeholder engagement, international networking and coordination of collaborative initiatives',
			'Contribute to strategic planning aligned with organizational objectives and international development priorities',
		],
		tags: ['NGO & Consulting', 'Leadership'],
	},
	{
		title: 'SAP Consulting & Development',
		org: 'MHP – A Porsche Company (360 programme)',
		period: '04/2025 – 07/2025',
		highlights: [
			'Foundational training in SAP S/4HANA, SAP BTP and enterprise business flows',
			'Structural understanding of ABAP architecture and UI integration patterns',
			'Agile project management methodologies through consulting case studies',
		],
		tags: ['SAP & Enterprise', 'Project Management'],
	},
	{
		title: 'Regional Adviser',
		org: 'BEST AISBL',
		period: '06/2024 – 06/2025',
		highlights: [
			'International events project management',
			'Overview and support of Local BEST Groups',
		],
		tags: ['Leadership', 'Project Management', 'NGO & Consulting'],
	},
	{
		title: 'Summer Internship – DevOps Introduction',
		org: 'IBM',
		period: '06/2024 – 08/2024',
		highlights: [
			'Version control: Git (project-level configuration)',
			'Cloud & containerization: Docker (image creation and publishing)',
			'Cloud computing fundamentals',
			'Linux: Rocky Linux (basic command implementation)',
			'CI/CD: Jenkins (setup and usage)',
		],
		tags: ['DevOps & Cloud', 'Networking & Linux'],
	},
	{
		title: 'Human Resources Coordinator',
		org: 'BEST Timisoara',
		period: '06/2023 – 06/2024',
		highlights: [
			'Recruitment, integration, mentoring and communication',
			'Conflict solving, training organisation and strategic planning',
		],
		tags: ['Leadership'],
	},
	{
		title: 'Summer Internship',
		org: 'Association "Savnet Training Center"',
		period: '07/2023 – 09/2023',
		summary: 'CCNAv7: Introduction to Networks (Cisco, 2023) · Linux Essentials (NDG / LPI, 2023)',
		highlights: [
			'Configured and troubleshot switches, routers and end devices, implementing IPv4/IPv6 addressing and static routing',
			'Secured network communication via SSH and Access Control Lists, applying best practices for small network security and inter-VLAN routing',
			'Administered basic Linux systems, managing user/group access and file permission controls',
		],
		tags: ['Networking & Linux', 'Security'],
	},
];

export const projects = [
	{
		title: 'BEST Course in Summer Timisoara',
		period: '11/2023 – 08/2024',
		role: 'Project Manager',
		tags: ['Project Management', 'Leadership'] as Tag[],
	},
	{
		title: 'MathWorks Hackathon',
		period: '03/2025 – 06/2025',
		role: 'Project Manager',
		tags: ['Project Management', 'Leadership'] as Tag[],
	},
	{
		title: 'International IT Train Shop',
		period: '05/2025 – 09/2025',
		role: 'Project Manager',
		tags: ['Project Management', 'Leadership'] as Tag[],
	},
	{
		title: 'Regional Meeting',
		period: '07/2025 – 11/2025',
		role: 'Project Manager',
		tags: ['Project Management', 'Leadership'] as Tag[],
	},
];

export const research = {
	title: 'Engineering Education in the Age of AI and Digital Transformation',
	period: '08/2025 – Present',
	highlights: [
		'Design and facilitation of research sessions testing how AI is reshaping engineering education',
		'Building individual-level measurement instruments and translating findings into ranked institutional recommendations',
	],
	tags: ['Research'] as Tag[],
};

export const courses = [
	{
		title: 'Cyber Security Course',
		where: 'AGH University of Kraków, Poland',
		period: '09/2023',
		highlights: [
			'Common cyberattack techniques and methods used to exploit systems and networks',
			'Security controls, risk mitigation strategies and best practices for protecting digital assets',
			'Threat detection, incident response and defensive security measures',
		],
		tags: ['Security'] as Tag[],
	},
	{
		title: '3D Modeling and Printing Course',
		where: 'Czech Technical University in Prague, Czech Republic',
		period: '08/2023',
		highlights: [
			'Key 3D printing methods, materials and production workflows used in industry',
			'3D modeling fundamentals and preparation of models for printing',
			'Industrial applications across engineering, manufacturing and product development',
		],
		tags: ['Design & Making'] as Tag[],
	},
];

export const education = [
	{
		school: 'Polytechnic University of Coimbra',
		degree: 'MS in Computer Engineering (Erasmus+ exchange)',
		period: '09/2026 – Present',
	},
	{
		school: 'Politehnica University of Timisoara',
		degree: 'MS in Robotics, Artificial Intelligence and Autonomous Systems',
		period: '2025 – Present',
	},
	{
		school: 'Politehnica University of Timisoara',
		degree: "Bachelor's in Automation and Computers, Informatics",
		period: '2022 – 2025',
	},
	{
		school: 'Polytechnic University of Turin',
		degree: 'CleanTech Academy (extra-curricular)',
		period: '04/2025 – 09/2025',
	},
	{
		school: 'Technical University of Moldova',
		degree: 'Preparation Year',
		period: '2021 – 2022',
	},
];

export const skills: { category: string; items: string[] }[] = [
	{ category: 'Development', items: ['OOP', 'C', 'C++', 'C#', 'JavaScript', 'CSS', 'Embedded Systems'] },
	{ category: 'Databases & Data', items: ['PL/SQL', 'Relational Databases', 'Oracle concepts', 'Query optimization'] },
	{
		category: 'Enterprise & Cloud',
		items: ['SAP BTP', 'ABAP architecture', 'S/4HANA', 'Docker', 'Jenkins (CI/CD)', 'Cloud fundamentals', 'Git/GitHub'],
	},
	{ category: 'Systems & Networking', items: ['Rocky Linux', 'System administration', 'Cisco Routing & Switching (CCNA)', 'Network security'] },
	{
		category: 'Consulting & Leadership',
		items: ['International team management', 'Strategic planning', 'Cross-border facilitation', 'NGO strategic planning', 'SWOT analysis'],
	},
	{ category: 'Design & Prototyping', items: ['3D modeling/printing', 'Adobe Illustrator', 'Canva'] },
];

export const languages = [
	{ name: 'Russian', level: 'Native', pct: 100 },
	{ name: 'English', level: 'Fluent', pct: 90 },
	{ name: 'Romanian', level: 'Fluent', pct: 90 },
	{ name: 'Portuguese', level: 'A2', pct: 30 },
];

export const allTags: Tag[] = [
	'Leadership',
	'Project Management',
	'NGO & Consulting',
	'SAP & Enterprise',
	'DevOps & Cloud',
	'Networking & Linux',
	'Security',
	'Research',
	'Design & Making',
];
