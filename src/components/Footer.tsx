import { motion } from 'framer-motion'
import { Mail, Heart } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ]

  const socials = [
    { icon: <GithubIcon size={18} />, href: 'https://github.com', label: 'GitHub' },
    { icon: <LinkedinIcon size={18} />, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: <Mail size={18} />, href: 'mailto:asadali108910@gmail.com', label: 'Email' },
  ]

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-3 gap-8 items-start mb-8">
          {/* Brand */}
          <div>
            <div className="text-2xl font-black gradient-text mb-2">AAK</div>
            <p className="text-slate-400 text-sm leading-relaxed">
              AI Engineer & Full Stack Developer building intelligent systems for the real world.
            </p>
          </div>

          {/* Quick links */}
          <div className="sm:text-center">
            <h4 className="text-slate-300 font-semibold text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="text-slate-500 hover:text-blue-400 text-sm transition-colors cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="sm:text-right">
            <h4 className="text-slate-300 font-semibold text-sm mb-4">Connect</h4>
            <div className="flex sm:justify-end gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-full flex items-center justify-center bg-slate-800 text-slate-400 hover:text-blue-400 hover:bg-slate-700 transition-colors border border-slate-700"
                  aria-label={s.label}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
            <p className="text-slate-500 text-xs mt-4">asadali108910@gmail.com</p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-slate-500 text-sm">
              © {currentYear} Asad Ali Khan. All rights reserved.
            </p>
            <p className="text-slate-600 text-xs flex items-center gap-1">
              Crafted with <Heart size={12} className="text-red-500 fill-current mx-1" /> using React, TypeScript & Framer Motion
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
