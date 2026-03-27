import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Brain, Eye, Code2, BarChart3 } from 'lucide-react'

const stats = [
  { value: '25+', label: 'AI Projects Completed' },
  { value: '3+', label: 'Roles & Internships' },
  { value: '4.0', label: 'GPA (7th Sem)' },
  { value: '2026', label: 'Graduation Year' },
]

const keyAreas = [
  {
    icon: <Brain size={22} />,
    title: 'Machine Learning & AI',
    desc: 'Supervised, unsupervised learning, model training and evaluation.',
  },
  {
    icon: <Eye size={22} />,
    title: 'Computer Vision',
    desc: 'YOLO object detection, CNNs, image preprocessing.',
  },
  {
    icon: <Code2 size={22} />,
    title: 'Full Stack Development',
    desc: 'Python, Flask, HTML, JavaScript, SQL databases.',
  },
  {
    icon: <BarChart3 size={22} />,
    title: 'Data Analysis & Visualization',
    desc: 'Feature engineering, Power BI dashboards, insights.',
  },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="section-padding bg-white dark:bg-slate-900" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-semibold mb-4 border border-blue-100 dark:border-blue-800">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Passionate about{' '}
            <span className="gradient-text">AI & Technology</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left – Profile card + Stats */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-8"
          >
            {/* Profile card */}
            <div
              className="relative rounded-3xl overflow-hidden p-8 flex items-center gap-6 shadow-xl shadow-blue-500/15"
              style={{ background: 'linear-gradient(135deg, #3B82F6, #2563EB)' }}
            >
              <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center text-white text-2xl font-black shrink-0 border-2 border-white/30">
                AAK
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Asad Ali Khan</h3>
                <p className="text-blue-100 text-sm mt-0.5">Associate AI Engineer</p>
                <p className="text-blue-200 text-xs mt-1">Bahria University, Islamabad</p>
              </div>
              <div className="absolute top-0 right-0 w-36 h-36 rounded-full bg-white/5 -translate-y-10 translate-x-10" />
              <div className="absolute bottom-0 left-0 w-28 h-28 rounded-full bg-white/5 translate-y-10 -translate-x-10" />
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-5 text-center border border-blue-100 dark:border-blue-800/50"
                >
                  <div className="text-2xl font-black gradient-text">{s.value}</div>
                  <div className="text-xs text-blue-600/70 dark:text-blue-400/70 font-medium mt-1">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right – Text + Key areas */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                Who am I?
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base">
                Aspiring AI professional with hands-on experience in machine learning, deep learning,
                computer vision, and data analysis. Skilled in building intelligent systems using
                Python, Flask, and modern AI frameworks. Passionate about solving real-world problems
                through data-driven solutions and continuously advancing in artificial intelligence
                and analytics.
              </p>
            </div>

            {/* Key areas */}
            <div className="grid sm:grid-cols-2 gap-3">
              {keyAreas.map((area, i) => (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/50 rounded-2xl p-4 cursor-default"
                >
                  <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white mb-3">
                    {area.icon}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">{area.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{area.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
