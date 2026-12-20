import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'

// SVG Social Icons
function LinkedInIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
    </svg>
  )
}

function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m-3.53 3.42c-.19 0-.42.07-.64.31-.22.24-.85.83-.85 2.02s.87 2.34.99 2.5c.12.16 1.71 2.61 4.14 3.66.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28s-1.44-.71-1.66-.79c-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.31-.75-1.8-.2-.47-.4-.41-.55-.42h-.47z" />
    </svg>
  )
}

const socialLinks = [
  {
    name: 'LinkedIn',
    label: 'LinkedIn',
    tooltip: 'LinkedIn Profile',
    href: 'https://www.linkedin.com/in/dimas-aji-nugroho',
    icon: LinkedInIcon,
    isExternal: true,
  },
  {
    name: 'Instagram',
    label: 'Instagram',
    tooltip: '@dimasaji_ngrho',
    href: 'https://www.instagram.com/dimasaji_ngrho/',
    icon: InstagramIcon,
    isExternal: true,
  },
  {
    name: 'WhatsApp',
    label: 'WhatsApp',
    tooltip: 'WhatsApp (+62 819-5912-5564)',
    href: 'https://wa.me/6281959125564',
    icon: WhatsAppIcon,
    isExternal: true,
  },
  {
    name: 'Email',
    label: 'Email',
    tooltip: 'Email (dimdimcraft.id@gmail.com)',
    href: 'mailto:dimdimcraft.id@gmail.com',
    icon: Mail,
    isExternal: false,
  },
]

const currentYear = new Date().getFullYear()

export default function Footer({ links = null, subtitle = null }) {
  return (
    <footer className="border-t border-[#0A213D]/10 py-10 md:py-12 bg-[#0A213D] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Brand & Subtitle */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3">
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <div className="w-8 h-8 rounded-full bg-[#FFB800] text-[#0A213D] font-extrabold text-xs flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              A
            </div>
            <span className="font-extrabold text-white text-base tracking-tight group-hover:text-[#FFB800] transition-colors">
              AJI<span className="text-[#FFB800]">.</span>
            </span>
          </Link>
          <div className="sm:border-l sm:border-white/15 sm:pl-3">
            <p className="text-xs text-neutral-400 max-w-sm leading-relaxed">
              {subtitle || 'Visual & Digital Designer — 3D Event Layout, Design & WordPress Development'}
            </p>
          </div>
        </div>

        {/* Center: Social Icons & optional Quick Links */}
        <div className="flex flex-col items-center gap-3">
          {/* Social Icons */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {socialLinks.map((item) => (
              <div key={item.name} className="relative group">
                <a
                  href={item.href}
                  target={item.isExternal ? '_blank' : undefined}
                  rel={item.isExternal ? 'noreferrer' : undefined}
                  aria-label={item.label}
                  title={item.tooltip}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#FFB800] border border-white/10 hover:border-[#FFB800] text-neutral-300 hover:text-[#0A213D] flex items-center justify-center transition-all duration-300 shadow-sm hover:scale-110 active:scale-95"
                >
                  <item.icon className="w-4 h-4 transition-transform group-hover:scale-110" />
                </a>

                {/* Floating Tooltip Bubble on Desktop */}
                <div className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-neutral-900 border border-white/15 rounded-md text-[11px] font-medium text-white opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap shadow-xl z-30 translate-y-1 group-hover:translate-y-0 hidden sm:block">
                  {item.tooltip}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-[1px] border-4 border-transparent border-t-neutral-900" />
                </div>
              </div>
            ))}
          </div>

          {/* Optional Navigation Links if provided */}
          {links && links.length > 0 && (
            <div className="flex flex-wrap justify-center gap-4 text-xs text-neutral-400 pt-1">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="hover:text-[#FFB800] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Right: Copyright */}
        <p className="text-xs text-neutral-400 text-center md:text-right">
          &copy; {currentYear} Aji. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
