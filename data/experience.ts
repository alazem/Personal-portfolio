export interface Experience {
    role: string;
    company?: string;
    period: string;
    bullets: string[];
}

export const experiences: Experience[] = [
    {
        role: 'Software Developer',
        period: 'May 2023 – Present',
        bullets: [
            'Developed and maintained production applications with real users.',
            'Built scalable backend systems and RESTful APIs.',
            'Optimized performance and improved system reliability.',
            'Delivered features across SaaS and web platforms.',
        ],
    },
];
