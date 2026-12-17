export type ProjectStatus = 'Concept' | 'In Development' | 'Completed'
export type ProjectCategory = 'Web' | 'Python & AI'

export interface Screenshot {
  /** Path under /public, e.g. "screenshots/encglink-home.webp". */
  src: string
  alt: string
  /** "contain" shows the whole image (use for very wide screenshots). Default: "cover". */
  fit?: 'cover' | 'contain'
}

export interface Project {
  id: string
  name: string
  tagline: string
  description: string
  category: ProjectCategory
  status: ProjectStatus
  technologies: string[]
  features: string[]
  /** What Saad personally did on this project. */
  contribution: string
  /** Add real images to /public/screenshots and list them here. */
  screenshots: Screenshot[]
  /** Leave empty until the repository exists. */
  repoUrl: string
  /** Leave empty until a live demo exists. */
  liveUrl: string
}

/**
 * TODO items are placeholders: replace them with real information.
 * Nothing here should claim features or completion that do not exist yet.
 */
export const projects: Project[] = [
  {
    id: 'encglink',
    name: 'ENCGLINK',
    tagline: 'A student services platform concept for a university community.',
    description:
      'A university-focused platform concept designed to centralize student services, campus activities and useful resources in one place. It is planned as an installable web app (PWA) reserved for students, available in English and French.',
    category: 'Web',
    status: 'In Development',
    technologies: ['PWA', 'Web application', 'English / French interface'],
    features: [
      'CampusLink: events, clubs and campus activities',
      'ReBook: buy, sell or swap books between students',
      'LostLink: lost and found objects',
      'StudyLink: share courses, summaries and academic resources',
      'Student sign-up and login, with a profile picture',
    ],
    contribution:
      'Product idea, feature planning and the development of the application as a beginner-friendly learning project.',
    screenshots: [
      {
        src: 'screenshots/encglink-home.webp',
        alt: 'ENCGLINK home screen with the CampusLink, ReBook, LostLink and StudyLink spaces',
      },
    ],
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: 'repair-platform',
    name: 'PC & Console Repair Platform',
    tagline: 'A web app for maintenance and repair requests.',
    description:
      'A web application project designed to facilitate PC and gaming console cleaning, maintenance and repair requests: customers submit a request with photos, and a single administrator manages the requests, prices and appointments.',
    category: 'Web',
    status: 'In Development',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Auth.js', 'Zod', 'Tailwind CSS'],
    features: [
      'Customer service requests with photo upload',
      'Internal administrator inbox for incoming requests',
      'Price proposals and appointment management',
      'Role-based access with authentication',
      'English and French interface, light and dark theme',
    ],
    contribution:
      'Product definition and requirements, and the iterative development of the application.',
    screenshots: [
      {
        src: 'screenshots/home-tech-service-home.webp',
        alt: 'Home page of the PC and console repair platform with a request-a-service button',
      },
    ],
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: 'mindtrack',
    name: 'MindTrack',
    tagline: 'A mood and journal tracker with weekly and monthly averages.',
    description:
      'A web application for tracking your mood day by day: record how you feel, review your history and keep a personal journal, with 7-day and 30-day averages shown on a dashboard. Available in English and French, with a light and dark theme.',
    category: 'Web',
    status: 'In Development',
    technologies: ['Web application', 'English / French interface'],
    features: [
      'Daily mood recording',
      '7-day and 30-day average mood (out of 5) on the dashboard',
      'Mood history',
      'Personal journal',
      'User accounts with login and logout',
      'English and French interface, light and dark theme',
    ],
    contribution:
      'Designed and built as a personal project.',
    screenshots: [
      {
        src: 'screenshots/mindtrack-dashboard.webp',
        alt: 'MindTrack dashboard with a greeting and the 7-day and 30-day mood averages',
        fit: 'contain',
      },
    ],
    repoUrl: '',
    liveUrl: '',
  },
]

export type ProjectFilter = 'All' | ProjectCategory

/** Built from the projects above, so a category only appears when it has a project. */
export const projectCategories: ProjectFilter[] = [
  'All',
  ...Array.from(new Set(projects.map((p) => p.category))),
]
