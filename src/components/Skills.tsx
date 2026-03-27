import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { Brain, Cpu, Code2, Database, Wrench } from 'lucide-react'

const categories = [
  {
    icon: <Brain size={24} />,
    title: 'AI & Machine Learning',
    skills: [
      'Supervised Learning',
      'Unsupervised Learning',
      'Model Training & Evaluation',
      'Logistic Regression',
      'Feature Selection',
      'Cross-Validation',
    ],
  },
  {
    icon: <Cpu size={24} />,
    title: 'Deep Learning & Computer Vision',
    skills: [
      'Convolutional Neural Networks',
      'Artificial Neural Networks',
      'YOLO Object Detection',
      'Image Preprocessing',
      'Feature Extraction',
      'Transfer Learning',
    ],
  },
  {
    icon: <Code2 size={24} />,
    title: 'Programming & Web',
    skills: ['Python', 'Flask', 'HTML5', 'JavaScript', 'REST APIs', 'Git'],
  },
  {
    icon: <Database size={24} />,
    title: 'Data & Databases',
    skills: [
      'Data Preprocessing',
      'Feature Engineering',
      'SQL & DBMS',
      'Data Cleaning',
      'Exploratory Data Analysis',
      'Statistical Analysis',
    ],
  },
  {
    icon: <Wrench size={24} />,
    title: 'Tools & Systems',
    skills: [
      'Power BI',
      'System Requirement Spec (SRS)',
      'Jupyter Notebook',
      'VS Code',
      'Figma',
      'Postman',
    ],
  },
]

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const card: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="section-padding bg-slate-50 dark:bg-slate-950" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-semibold mb-4 border border-blue-100 dark:border-blue-800">
            Skills & Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Technologies I{' '}
            <span className="gradient-text">Work With</span>
          </h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            A broad toolkit spanning AI, machine learning, full stack development, and data science.
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {categories.map((cat) => (
            <motion.div
              key={cat.title}
              variants={card}
              whileHover={{ scale: 1.02, y: -4, transition: { duration: 0.2 } }}
              className="bg-white dark:bg-slate-900 border border-blue-100 dark:border-blue-900/50 rounded-3xl p-6 flex flex-col gap-5 shadow-sm hover:shadow-lg hover:shadow-blue-100/60 dark:hover:shadow-blue-900/30 transition-shadow"
            >
              {/* Card header */}
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/30">
                  {cat.icon}
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                  {cat.title}
                </h3>
              </div>

              {/* Skill tags */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border border-blue-100 dark:border-blue-800/50"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
