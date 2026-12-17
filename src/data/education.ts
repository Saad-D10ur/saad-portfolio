export interface EducationEntry {
  id: string
  title: string
  detail: string
  status: 'Completed' | 'In progress'
  /** Optional: add the year once you want it shown. */
  year?: string
  points: string[]
}

export const education: EducationEntry[] = [
  {
    id: 'bac-original',
    title: 'Baccalaureate in Original Education',
    detail: 'Très Bien distinction',
    status: 'Completed',
    points: ['Second-highest national average'],
  },
  {
    id: 'bac-physics',
    title: 'Baccalaureate in Physical Sciences',
    detail: 'Independent candidate',
    status: 'In progress',
    points: ['Preparing independently, alongside self-directed learning in software and AI'],
  },
]

export interface Certification {
  id: string
  title: string
  issuer: string
  /** Fill in later. Leave empty to hide. */
  date: string
  credentialId: string
  url: string
}

export const certifications: Certification[] = [
  {
    id: 'intro-ai',
    title: 'Introduction to AI',
    issuer: 'Coursera',
    date: '',
    credentialId: '',
    url: '',
  },
  {
    id: 'intro-se',
    title: 'Introduction to Software Engineering',
    issuer: 'Coursera',
    date: '',
    credentialId: '',
    url: '',
  },
  {
    id: 'python-ai-ds',
    title: 'Python for AI and Data Science',
    issuer: 'Coursera',
    date: '',
    credentialId: '',
    url: '',
  },
]
