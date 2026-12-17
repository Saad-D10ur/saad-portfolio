import { profile, socials } from '../data/site'
import { GitHubIcon, LinkedInIcon, Monogram } from './icons'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-10 text-sm text-faint sm:flex-row md:px-8">
        <div className="flex items-center gap-3">
          <Monogram className="h-7 w-7" />
          <p>
            © {YEAR} {profile.name}. {profile.location}.
          </p>
        </div>
        <ul className="flex items-center gap-4">
          <li>
            <a
              href={socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (opens in a new tab)"
              className="text-muted transition-colors hover:text-amber"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
          </li>
          <li>
            <a
              href={socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
              className="text-muted transition-colors hover:text-amber"
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
