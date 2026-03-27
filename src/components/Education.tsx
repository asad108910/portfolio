import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, Calendar, MapPin } from 'lucide-react'

const education = [
  {
    degree: 'Bachelor of Information Technology (BIT)',
    institution: 'Bahria University',
    location: 'Islamabad, Pakistan',
    period: '2022 – 2026',
    status: 'In Progress',
    highlights: ['CGPA: 4.0 in 7th Semester', 'Merit-Based Scholarships', 'Final Year AI Project'],
  },
  {
    degree: 'FSc (ICS) – Intermediate',
    institution: 'Superior College',
    location: 'Pakistan',
    period: '2020 – 2022',
    status: 'Completed',
    highlights: ['Computer Science stream', 'Mathematics & Physics', 'ICS with Statistics'],
  },
  {
    degree: 'Matriculation – Secondary School',
    institution: 'Rawal Cadet College',
    location: 'Rawalpindi, Pakistan',
    period: '2018 – 2020',
    status: 'Completed',
    highlights: ['Computer Science focus', 'Cadet discipline & leadership'],
  },
]

export default function Education() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="education" className="section-padding bg-white dark:bg-slate-900" ref={ref}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-semibold mb-4 border border-blue-100 dark:border-blue-800">
            Education
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Academic <span className="gradient-text">Background</span>
          </h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400">
            A strong educational foundation in computer science and information technology.
          </p>
        </motion.div>

        {/* Education cards */}
        <div className="space-y-6">
          {education.map((edu, i) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ scale: 1.01, y: -3 }}
              className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/50 rounded-3xl p-6 shadow-sm hover:shadow-lg hover:shadow-blue-100/50 dark:hover:shadow-blue-900/30 transition-all"
            >
              <div className="flex flex-wrap items-start gap-4">
                {/* Icon */}
                <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-md shadow-blue-500/30">
                  <GraduationCap size={22} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">{edu.degree}</h3>
                      <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{edu.institution}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 ${
                      edu.status === 'In Progress'
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}>
                      {edu.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar size={11} /> {edu.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={11} /> {edu.location}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {edu.highlights.map((h) => (
                      <span
                        key={h}
                        className="px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-400 text-xs font-medium border border-blue-100 dark:border-slate-600"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
