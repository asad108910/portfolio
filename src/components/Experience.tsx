import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Briefcase, MapPin, Calendar } from 'lucide-react'

const experiences = [
  {
    role: 'Associate AI Engineer',
    company: 'Nokia',
    location: 'Pakistan',
    period: '2024 – Present',
    type: 'Full-time',
    current: true,
    points: [
      'Working on AI-driven network optimization and telecom solutions',
      'Applying machine learning models in production real-world systems',
      'Collaborating with cross-functional teams on intelligent automation',
    ],
    tags: ['AI', 'Machine Learning', 'Network Optimization', 'Telecom'],
  },
  {
    role: 'AI & Data Science Intern',
    company: 'National Centre for Physics (NCP)',
    location: 'Islamabad',
    period: '2023 – 2024',
    type: 'Internship',
    current: false,
    points: [
      'Developed ML and DL models using Python and TensorFlow',
      'Applied classification and analysis techniques on real datasets',
      'Implemented YOLO-based object detection pipelines',
    ],
    tags: ['Python', 'YOLO', 'Deep Learning', 'Data Science'],
  },
  {
    role: 'Graphic Design Intern',
    company: 'CodexCue',
    location: 'Remote',
    period: '2023',
    type: 'Internship',
    current: false,
    points: [
      'Designed digital content using visual design principles',
      'Applied color theory, typography, and layout techniques',
      'Created brand-consistent marketing materials',
    ],
    tags: ['Figma', 'Color Theory', 'UI Design', 'Visual Communication'],
  },
]

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" className="section-padding bg-white dark:bg-slate-900" ref={ref}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-semibold mb-4 border border-blue-100 dark:border-blue-800">
            Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Professional <span className="gradient-text">Journey</span>
          </h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400">
            Real-world experience across AI, data science, and design.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-blue-200 dark:bg-blue-800 hidden sm:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative sm:pl-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-4 top-6 w-5 h-5 rounded-full bg-blue-600 ring-4 ring-white dark:ring-slate-900 hidden sm:flex items-center justify-center z-10">
                  {exp.current && (
                    <span className="w-2 h-2 rounded-full bg-white animate-ping absolute" />
                  )}
                </div>

                {/* Card */}
                <motion.div
                  whileHover={{ scale: 1.01, y: -2 }}
                  className="bg-slate-50 dark:bg-slate-800/60 rounded-3xl p-6 border border-blue-100 dark:border-blue-900/50 shadow-sm hover:shadow-lg hover:shadow-blue-100/50 dark:hover:shadow-blue-900/30 transition-all"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{exp.role}</h3>
                        {exp.current && (
                          <span className="px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 text-xs font-semibold">
                            Current
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
                        <span className="flex items-center gap-1 font-semibold text-blue-700 dark:text-blue-400">
                          <Briefcase size={14} />
                          {exp.company}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin size={12} />
                          {exp.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar size={12} />
                          {exp.period}
                        </span>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 text-xs font-medium border border-blue-100 dark:border-slate-600">
                      {exp.type}
                    </span>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {exp.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                        {pt}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium border border-blue-100 dark:border-blue-800/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
