export type SkillCategory =
    | 'Frontend'
    | 'Languages'
    | 'Database'
    | 'Tools'
    | 'Networking'

export interface Skill {
    id: string
    name: string
    symbol: string
    category: SkillCategory
    color: string
    description: string
    joke: string
}

export const skills = [
    {
        id: 'html',
        name: 'HTML',
        symbol: 'HTML',
        category: 'Frontend',
        color: '#FB923C',
        description: 'Structuring accessible and meaningful web pages.',
        joke: 'The skeleton of the internet.',
    },
    {
        id: 'css',
        name: 'CSS',
        symbol: 'CSS',
        category: 'Frontend',
        color: '#60A5FA',
        description: 'Creating responsive layouts and attractive interfaces.',
        joke: 'Centering a div is a life achievement.',
    },
    {
        id: 'javascript',
        name: 'JavaScript',
        symbol: 'JS',
        category: 'Languages',
        color: '#FACC15',
        description: 'Adding functionality and interactivity to websites.',
        joke: 'Expect the unexpected.',
    },
    {
        id: 'react',
        name: 'React',
        symbol: '⚛',
        category: 'Frontend',
        color: '#67E8F9',
        description: 'Building interactive, component-based user interfaces.',
        joke: 'My answer to everything: make it a component.',
    },
    {
        id: 'tailwind',
        name: 'Tailwind CSS',
        symbol: 'TW',
        category: 'Frontend',
        color: '#38BDF8',
        description: 'Creating modern and responsive designs using utility classes.',
        joke: 'CSS, but with extra words.',
    },
    {
        id: 'git',
        name: 'Git & GitHub',
        symbol: 'Git',
        category: 'Tools',
        color: '#FB923C',
        description: 'Managing source code, version history and collaboration.',
        joke: 'My emergency undo button.',
    },
    {
        id: 'bootstrap',
        name: 'Bootstrap',
        symbol: 'B',
        category: 'Frontend',
        color: '#C084FC',
        description: 'Developing responsive websites using reusable UI components.',
        joke: 'A little class goes a long way.',
    },
    {
        id: 'typescript',
        name: 'TypeScript',
        symbol: 'TS',
        category: 'Languages',
        color: '#60A5FA',
        description: 'Writing type-safe and maintainable JavaScript applications.',
        joke: 'JavaScript with trust issues.',
    },
    {
        id: 'python',
        name: 'Python',
        symbol: 'Py',
        category: 'Languages',
        color: '#FDE68A',
        description: 'Programming, problem-solving and automation.',
        joke: 'Where indentation has consequences.',
    },
    {
        id: 'sql-server',
        name: 'SQL Server',
        symbol: 'SQL',
        category: 'Database',
        color: '#F87171',
        description: 'Managing, storing and querying relational data.',
        joke: 'SELECT * FROM my_problems;',
    },
    {
        id: 'csharp',
        name: 'C#',
        symbol: 'C#',
        category: 'Languages',
        color: '#C084FC',
        description: 'Developing applications using object-oriented programming.',
        joke: 'Stay classy.',
    },
    {
        id: 'cisco',
        name: 'Cisco Networking',
        symbol: 'LAN',
        category: 'Networking',
        color: '#67E8F9',
        description: 'Understanding computer networks, connectivity and routing.',
        joke: 'Have you checked the cables?',
    },
] as const satisfies readonly Skill[]