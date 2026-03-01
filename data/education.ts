export interface Education {
    degree: string;
    institution: string;
    period: string;
    details?: string[];
}

export const educations: Education[] = [
    {
        degree: 'B.Sc. in Software Engineering',
        institution: 'Addis Ababa Science and Technology University',
        period: 'Sep 2022 – Aug 2027',
        details: [
            'Relevant coursework: Internet Programming, Database Systems, OOP (Java), Operating Systems, Computer Architecture, Advanced Programming, Intro to Machine Learning',
        ],
    },
    {
        degree: 'Africa to Silicon Valley — Competitive Programming',
        institution: 'A2SV',
        period: 'Mar 2024 – Present',
        details: [
            'Advanced algorithms including graphs, dynamic programming, and advanced data structures.',
        ],
    },
    {
        degree: 'Back-End Web Development',
        institution: 'ALX Africa',
        period: 'Jan 2025 – Apr 2025',
        details: [
            'Training focused on backend engineering, REST APIs, databases, authentication, and deployment.',
        ],
    },
];
