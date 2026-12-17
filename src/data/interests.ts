export type InterestIcon = 'brain' | 'code' | 'cpu' | 'wrench'

export interface Interest {
  id: string
  icon: InterestIcon
  title: string
  description: string
  /** Small technical detail line shown on the card. */
  tags: string[]
  code: string
}

/** These are areas of interest and learning, not claims of professional expertise. */
export const interests: Interest[] = [
  {
    id: 'ai-ml',
    icon: 'brain',
    title: 'Artificial Intelligence & Machine Learning',
    description:
      'Learning how models learn from data, and experimenting with Python to understand the fundamentals before going deeper.',
    tags: ['Python', 'Data', 'Fundamentals'],
    code: 'AI.01',
  },
  {
    id: 'software',
    icon: 'code',
    title: 'Software Engineering',
    description:
      'Designing and building web applications, with attention to clean structure, readable code and a good user experience.',
    tags: ['Web apps', 'Architecture', 'Git'],
    code: 'SW.02',
  },
  {
    id: 'electronics',
    icon: 'cpu',
    title: 'Electronics & Embedded Systems',
    description:
      'Exploring how circuits and microcontrollers connect software to the physical world, an area I want to study seriously.',
    tags: ['Circuits', 'Embedded', 'Exploring'],
    code: 'EL.03',
  },
  {
    id: 'hardware',
    icon: 'wrench',
    title: 'PC Hardware & Troubleshooting',
    description:
      'Enjoying the process of diagnosing PC and console problems, understanding components and fixing what does not work.',
    tags: ['Diagnostics', 'Components', 'Repair'],
    code: 'HW.04',
  },
]
