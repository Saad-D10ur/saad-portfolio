/**
 * Central personal information. Edit this file to update the whole site.
 * Anything marked TODO is a placeholder you should replace.
 */

export const profile = {
  name: 'Saad',
  location: 'Morocco',
  title: 'Aspiring Software Engineer | AI & Machine Learning Enthusiast',
  greeting: "Hi, I'm Saad.",
  headline: 'Building at the intersection of Software, AI & Engineering.',
  intro:
    'A motivated, technically curious student from Morocco who learns independently, explores new technologies and turns what he learns into practical projects.',
  subtitle: 'SOFTWARE • AI • ENGINEERING',
  /** Honest status line: no claim of professional availability. */
  status: 'Learning & building projects',
} as const

export const socials = {
  // TODO: replace with your real profile URLs.
  github: { label: 'GitHub', url: 'https://github.com/Saad-D10ur', handle: 'github.com/Saad-D10ur' },
  linkedin: {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/saad-diour',
    handle: 'linkedin.com/in/saad-diour',
  },
} as const

export const contact = {
  // TODO: replace with your professional email address
  email: 'Saadkanouni07@gmail.com',
  /**
   * Formspree endpoint for handling contact submissions.
   * Get a free endpoint at https://formspree.io/ and create a form.
   * When empty, the form opens the visitor's email app (mailto) instead.
   */
  formEndpoint: 'https://formspree.io/f/xzegadkn', // Replace with your Formspree ID
} as const

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'interests', label: 'Interests' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'beyond', label: 'Beyond Code' },
  { id: 'contact', label: 'Contact' },
] as const

export type SectionId = (typeof nav)[number]['id']

export interface PhotoSlot {
  /** Path under /public, e.g. "photos/saad.jpg". Leave empty to hide the photo. */
  src: string
  alt: string
}

/** Optional portrait shown in the About section once you add a photo. */
export const aboutPhoto: PhotoSlot = {
  src: 'photos/saad-portrait.webp',
  alt: 'Black and white portrait of Saad holding a camera in front of his face',
}

export const about = {
  lead: 'I am a student driven by curiosity: I like understanding how software, machine intelligence and electronics actually work, then building something with that knowledge.',
  paragraphs: [
    'I completed my Baccalaureate in Original Education with a Très Bien distinction and the second-highest national average. I am now preparing the Baccalaureate in Physical Sciences as an independent candidate, a path that matches my interest in engineering.',
    'My interest in software engineering and artificial intelligence grew through online courses and personal projects. I enjoy learning on my own, breaking problems down and shipping small applications that I can improve over time.',
    'I am equally curious about electronics and hardware, from troubleshooting PCs to understanding embedded systems. My goal is to pursue engineering studies and keep building solid technical foundations.',
  ],
  highlights: [
    { label: 'Based in', value: 'Morocco' },
    { label: 'Focus', value: 'Software, AI & ML' },
    { label: 'Learning mode', value: 'Independent, project-driven' },
    { label: 'Goal', value: 'Engineering studies' },
  ],
} as const
