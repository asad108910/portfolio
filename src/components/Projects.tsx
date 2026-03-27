import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Brain, Eye, BarChart3, Plane, ShoppingCart, Globe, MessageCircleHeart } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'AI-Based Student Stress Management System',
    badge: 'Final Year Project',
    description:
      'An AI-powered web application designed to predict and manage student stress, anxiety, and depression. Features a smart chatbot, interactive stress-relief games, personalised dashboards, and AI-driven recommendations.',
    icon: <Brain size={28} />,
    tags: ['Python', 'Flask', 'Machine Learning', 'Deep Learning', 'NLP', 'SQL'],
    features: ['Stress prediction ML model', 'Chatbot integration', 'Real-time dashboards', 'Game-based therapy'],
  },
  {
    id: 2,
    title: 'Student Mental Health Chatbot',
    badge: 'AI Chatbot',
    description:
      'A dedicated AI-powered chatbot built to reduce student stress and help them connect with certified psychologists. The bot provides emotional support, mental wellness tips, and intelligently recommends nearby or online psychologists based on student needs.',
    icon: <MessageCircleHeart size={28} />,
    tags: ['Python', 'NLP', 'Flask', 'AI', 'Chatbot', 'Mental Health'],
    features: ['Stress relief conversations', 'Psychologist recommendations', 'Emotional support AI', 'Student wellness tips'],
  },
  {
    id: 3,
    title: 'E-Commerce Mobile App',
    badge: 'Mobile App',
    description:
      'A fully functional cross-platform e-commerce mobile application built with Flutter and Dart. Features product browsing, shopping cart, user authentication, order management, and a smooth checkout experience.',
    icon: <ShoppingCart size={28} />,
    tags: ['Flutter', 'Dart', 'Firebase', 'REST API', 'Mobile Dev'],
    features: ['Product catalogue', 'Shopping cart & checkout', 'User authentication', 'Order management'],
  },
  {
    id: 4,
    title: 'Dockerised Web Application',
    badge: 'DevOps · Web',
    description:
      'A fully deployed web application containerised using Docker for consistent, scalable deployment. Includes Docker Compose configuration, environment management, and production-ready deployment pipeline.',
    icon: <Globe size={28} />,
    tags: ['Docker', 'Docker Compose', 'Web', 'DevOps', 'Deployment'],
    features: ['Docker containerisation', 'Docker Compose setup', 'Production deployment', 'Environment config'],
  },
  {
    id: 5,
    title: 'Computer Vision Healthcare Projects',
    badge: 'Computer Vision',
    description:
      'A suite of healthcare-focused computer vision projects including brain tumor detection using CNNs and chest X-ray disease classification with advanced image preprocessing and feature extraction pipelines.',
    icon: <Eye size={28} />,
    tags: ['Python', 'CNNs', 'TensorFlow', 'OpenCV', 'Medical Imaging'],
    features: ['Brain tumor detection', 'Chest X-ray classification', 'Image augmentation', 'Feature extraction'],
  },
  {
    id: 6,
    title: 'Classification & Detection Projects',
    badge: 'Machine Learning',
    description:
      'A collection of supervised learning projects including car detection using YOLO and medical dataset classification. Focused on feature engineering, hyperparameter tuning, and model evaluation.',
    icon: <BarChart3 size={28} />,
    tags: ['Python', 'YOLO', 'Scikit-learn', 'Pandas', 'NumPy'],
    features: ['YOLO object detection', 'Medical dataset analysis', 'Feature engineering', 'Model comparison'],
  },
  {
    id: 7,
    title: 'Flight Reservation System',
    badge: 'Full Stack',
    description:
      'A comprehensive full-stack flight reservation web application built with Flask and SQL. Includes passenger booking, flight scheduling, admin dashboard, seat selection, and complete database management.',
    icon: <Plane size={28} />,
    tags: ['Python', 'Flask', 'SQL', 'HTML', 'JavaScript', 'Bootstrap'],
    features: ['Online booking system', 'Admin dashboard', 'Database management', 'Seat selection'],
  },
]

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="section-padding bg-slate-950" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-blue-900/30 text-blue-400 text-sm font-semibold mb-4 border border-blue-800">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            25+ AI projects completed — highlights spanning machine learning, computer vision, mobile apps, and DevOps.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: (i % 4) * 0.12 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-slate-900 rounded-3xl border border-slate-700/60 hover:border-blue-700/50 shadow-sm hover:shadow-xl hover:shadow-blue-900/30 overflow-hidden transition-all"
            >
              {/* Card top */}
              <div
                className="p-6 flex items-start justify-between"
                style={{ background: 'linear-gradient(135deg, #3B82F6, #2563EB)' }}
              >
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-white">
                  {project.icon}
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/90 text-blue-700">
                  {project.badge}
                </span>
              </div>

              {/* Card body */}
              <div className="p-6 space-y-4">
                <h3 className="text-lg font-bold text-white leading-tight">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {project.description}
                </p>

                {/* Feature highlights */}
                <div className="grid grid-cols-2 gap-2">
                  {project.features.map((f) => (
                    <div key={f} className="flex items-center gap-1.5 text-xs text-slate-500">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-900/30 text-blue-300 border border-blue-800/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
