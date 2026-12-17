/**
 * Skills are listed by category with an honest status instead of percentages:
 *  - "used"      → used in at least one of my projects
 *  - "learning"  → actively learning it now
 *  - "exploring" → interest area, early exploration
 * Edit freely; only list what is true.
 */
export type SkillStatus = 'used' | 'learning' | 'exploring'

export interface Skill {
  name: string
  status: SkillStatus
}

export interface SkillCategory {
  id: string
  title: string
  note: string
  skills: Skill[]
}

export const skillStatusLabel: Record<SkillStatus, string> = {
  used: 'Used in projects',
  learning: 'Learning',
  exploring: 'Exploring',
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    note: 'Languages I am learning or have used in my projects.',
    skills: [
      { name: 'Python', status: 'learning' },
      { name: 'TypeScript', status: 'learning' },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    note: 'Technologies used in my web projects.',
    skills: [
      { name: 'React', status: 'used' },
      { name: 'Next.js', status: 'used' },
      { name: 'Tailwind CSS', status: 'used' },
      { name: 'PostgreSQL', status: 'used' },
      { name: 'Prisma', status: 'used' },
      { name: 'Progressive Web Apps', status: 'used' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    note: 'Current learning areas.',
    skills: [
      { name: 'AI fundamentals', status: 'learning' },
      { name: 'Python for data science', status: 'learning' },
      { name: 'Machine learning basics', status: 'learning' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    note: 'The tooling around my workflow.',
    skills: [
      { name: 'Git', status: 'used' },
      { name: 'GitHub', status: 'used' },
      { name: 'Development environments', status: 'used' },
    ],
  },
  {
    id: 'electronics',
    title: 'Electronics',
    note: 'Areas of interest I am starting to explore.',
    skills: [
      { name: 'Circuit fundamentals', status: 'exploring' },
      { name: 'Embedded systems', status: 'exploring' },
      { name: 'PC hardware troubleshooting', status: 'exploring' },
    ],
  },
]
