import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Trophy, Star, Laptop } from 'lucide-react'

const awards = [
  {
    icon: <Trophy size={28} />,
    title: 'Multiple Merit-Based Scholarships',
    subtitle: 'Bahria University',
    description: 'Awarded scholarships for achieving top academic positions across multiple semesters, recognising academic excellence.',
    tag: 'Academic Excellence',
    year: '2022 – Present',
  },
  {
    icon: <Star size={28} />,
    title: '4.0 GPA Achievement',
    subtitle: '7th Semester – Bahria University',
    description: 'Achieved a perfect 4.0 GPA in the 7th semester, demonstrating consistent high performance and dedication to academic excellence.',
    tag: 'Perfect GPA',
    year: '2025',
  },
  {
    icon: <Laptop size={28} />,
    title: "Prime Minister's Youth Laptop Scheme",
    subtitle: 'Government of Pakistan',
    description: "Awarded a laptop under the Prime Minister's Youth Laptop Scheme in recognition of outstanding academic performance and merit.",
    tag: 'National Award',
    year: '2023',
  },
]

export default function Awards() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="awards" className="section-padding bg-slate-50 dark:bg-slate-950" ref={ref}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-semibold mb-4 border border-blue-100 dark:border-blue-800">
            Recognition
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Awards & <span className="gradient-text">Achievements</span>
          </h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400">
            Recognised for academic excellence and outstanding performance.
          </p>
        </motion.div>

        {/* Awards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {awards.map((award, i) => (
            <motion.div
              key={award.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ scale: 1.03, y: -6 }}
              className="bg-white dark:bg-slate-900 border border-blue-100 dark:border-blue-900/50 rounded-3xl p-6 flex flex-col gap-4 shadow-sm hover:shadow-xl hover:shadow-blue-100/60 dark:hover:shadow-blue-900/30 transition-all"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
                {award.icon}
              </div>

              {/* Content */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 border border-blue-100 dark:border-blue-800/50">
                    {award.tag}
                  </span>
                  <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">{award.year}</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                  {award.title}
                </h3>
                <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">{award.subtitle}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {award.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
