import { url } from '../lib/url.js'
const LINKS = [
  { href: url('/#services'), label: 'Services' },
  { href: url('/#process'), label: 'How We Work' },
  { href: url('/#contact'), label: 'Contact' },
]

const SOCIALS = [
  { label: 'Facebook', href: 'https://www.facebook.com/serenitysolutionsplus' },
  { label: 'Instagram', href: 'https://www.instagram.com/serenitysolutionsplus' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@serenitysolutionsplus' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-pine-deep py-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 sm:flex-row sm:justify-between">
        <div className="max-w-xs">
          <a href={url('/')} aria-label="Serenity Solutions Plus home">
            <img src={url('/serenity-logo.webp')} alt="Serenity Solutions Plus" className="h-14 w-auto" />
          </a>
          <p className="mt-3 font-sans text-sm leading-relaxed text-paper/60">
            Digital marketing for local and small businesses across the Philippines.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-8 gap-y-3" aria-label="Footer">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-sm text-paper/70 transition-colors duration-200 hover:text-paper"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex gap-4">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-sm text-paper/70 transition-colors duration-200 hover:text-paper"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-3 border-t border-paper/10 px-6 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-sans text-xs text-paper/50">
          © {year} Serenity Solutions Plus All rights reserved.
        </p>
        <a
          href={url('/privacy-policy')}
          className="font-sans text-xs text-paper/50 transition-colors duration-200 hover:text-paper/80"
        >
          Privacy Policy
        </a>
      </div>
    </footer>
  )
}
