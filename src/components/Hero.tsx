import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { Eye, Mail, ArrowDown } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './SocialIcons'
import asadPhoto from '../assets/asad.jpeg'

const floatingBadges = [
  { label: 'Python', delay: 0 },
  { label: 'TensorFlow', delay: 0.2 },
  { label: 'YOLO', delay: 0.4 },
  { label: 'Flask', delay: 0.6 },
  { label: 'Computer Vision', delay: 0.8 },
  { label: 'Deep Learning', delay: 1.0 },
]

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Subtle background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 -left-40 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{ background: '#3B82F6' }}
        />
        <div
          className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{ background: '#3B82F6' }}
        />
      </div>

      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `radial-gradient(circle, #3B82F6 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left – Text Content */}
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item} className="flex items-center gap-2 mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium border border-blue-100 dark:border-blue-800">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                Available for Opportunities
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-slate-900 dark:text-white mb-4"
            >
              Hi, I'm{' '}
              <span className="gradient-text">Asad Ali</span>
              <br />
              <span className="gradient-text">Khan</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="text-lg sm:text-xl font-semibold text-blue-600 dark:text-blue-400 mb-4"
            >
              Associate AI Engineer
            </motion.p>

            <motion.p
              variants={item}
              className="text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-8 max-w-lg"
            >
              Building intelligent AI-powered systems and scalable web applications to solve
              real-world problems.
            </motion.p>

            {/* CTA Button */}
            <motion.div variants={item} className="flex flex-wrap gap-3 mb-10">
              <motion.a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
                }}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-shadow cursor-pointer"
                style={{ background: 'linear-gradient(135deg, #3B82F6, #2563EB)' }}
              >
                <Eye size={18} />
                View Projects
              </motion.a>
            </motion.div>

            {/* Social links */}
            <motion.div variants={item} className="flex items-center gap-3">
              {[
                { icon: <GithubIcon size={18} />, href: 'https://github.com', label: 'GitHub' },
                { icon: <LinkedinIcon size={18} />, href: 'https://linkedin.com', label: 'LinkedIn' },
                { icon: <Mail size={18} />, href: 'mailto:asadali108910@gmail.com', label: 'Email' },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-white dark:bg-slate-800 text-blue-500 dark:text-blue-400 shadow-md shadow-blue-100/60 hover:shadow-blue-200 hover:text-blue-700 dark:hover:text-blue-300 transition-all border border-blue-100 dark:border-slate-700"
                  aria-label={s.label}
                >
                  {s.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right – Profile photo + Floating badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center relative"
          >
            {/* Glow */}
            <div
              className="absolute inset-0 m-auto w-72 h-72 rounded-full blur-3xl opacity-20 animate-pulse"
              style={{ background: '#3B82F6' }}
            />

            {/* Photo circle */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80">
              <div
                className="w-full h-full rounded-full overflow-hidden shadow-2xl border-4 border-white dark:border-slate-700"
                style={{ boxShadow: '0 0 0 8px rgba(59,130,246,0.1), 0 25px 50px -12px rgba(59,130,246,0.25)' }}
              >
                <img
                  src={asadPhoto}
                  alt="Asad Ali Khan"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating badges — all blue toned */}
              {floatingBadges.map((badge, i) => {
                const positions = [
                  { top: '-8%', left: '-18%' },
                  { top: '10%', right: '-22%' },
                  { top: '48%', right: '-26%' },
                  { bottom: '5%', right: '-20%' },
                  { bottom: '-8%', left: '-16%' },
                  { top: '45%', left: '-28%' },
                ]
                return (
                  <motion.div
                    key={badge.label}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + badge.delay, duration: 0.4 }}
                    style={{
                      position: 'absolute',
                      ...positions[i],
                      animation: `float ${4 + i * 0.5}s ease-in-out infinite`,
                      animationDelay: `${i * 0.3}s`,
                    }}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold shadow-md bg-blue-50 text-blue-700 border border-blue-100 whitespace-nowrap dark:bg-blue-900/40 dark:text-blue-300 dark:border-blue-800"
                  >
                    {badge.label}
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="flex justify-center mt-16"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="flex flex-col items-center gap-1 text-blue-400 dark:text-blue-600 cursor-pointer"
            onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
            <ArrowDown size={16} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
