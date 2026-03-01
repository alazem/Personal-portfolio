export interface SkillCategory {
    category: string;
    items: string[];
}

export const skills: SkillCategory[] = [
    {
        category: 'Languages',
        items: ['JavaScript', 'TypeScript', 'Python', 'Go', 'SQL', 'C++', 'Java', 'PHP', 'HTML', 'CSS'],
    },
    {
        category: 'Frameworks',
        items: ['Next.js', 'React', 'Node.js', 'Django', 'FastAPI', 'Tailwind CSS'],
    },
    {
        category: 'Tools',
        items: ['Docker', 'Git & GitHub', 'Postman', 'VS Code', 'IntelliJ'],
    },
    {
        category: 'Concepts',
        items: ['Clean Architecture', 'Microservices', 'Distributed Systems', 'Agile', 'Leadership'],
    },
];
