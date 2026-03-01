export interface Project {
    title: string;
    description: string;
    bullets: string[];
    tech: string[];
    live?: string;
    github?: string;
}

export const projects: Project[] = [
    {
        title: 'Ignite Technologies Website',
        description: 'Corporate website with custom CMS.',
        bullets: [
            'Built full-stack platform enabling dynamic content management',
            'Reduced content update time by ~60%',
            'Designed REST APIs and relational database schema',
            'Achieved sub-300ms API response times',
        ],
        tech: ['Next.js', 'Django', 'DRF', 'PostgreSQL'],
        live: 'https://ignitetechnologies.vercel.app/',
    },
    {
        title: 'Eco Loop — Waste Management Mobile App',
        description: 'Mobile app for sustainable waste management.',
        bullets: [
            'Implemented pickup workflow and notifications',
            'Integrated Firebase Auth and Firestore',
            'Near real-time updates (<1s latency)',
            'Improved UI performance by ~25%',
        ],
        tech: ['Flutter', 'Firebase', 'Dart'],
        github: 'https://github.com/alazem/Ecoloop_Project',
    },
    {
        title: 'Buna Coffee House Website',
        description: 'Responsive ordering web app for a coffee house.',
        bullets: [
            'Built responsive ordering web app',
            'Supports 100+ products with cart workflow',
            'Reduced UI redundancy by ~30%',
            'Improved load speed by ~40%',
        ],
        tech: ['Next.js', 'React', 'Tailwind'],
        live: 'https://v0-coffee-house-website-omega.vercel.app/',
    },
];
