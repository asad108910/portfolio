import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, MessageSquare, MapPin } from 'lucide-react'
import { LinkedinIcon, GithubIcon } from './SocialIcons'

const contactItems = [
  {
    icon: <Mail size={22} />,
    label: 'Email',
    value: 'asadali108910@gmail.com',
    href: 'mailto:asadali108910@gmail.com',
  },
  {
    icon: <LinkedinIcon size={22} />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/asad-ali-khan',
    href: 'https://linkedin.com',
  },
  {
    icon: <GithubIcon size={22} />,
    label: 'GitHub',
    value: 'github.com/asad-ali-khan',
    href: 'https://github.com',
  },
  {
    icon: <MapPin size={22} />,
    label: 'Location',
    value: 'Islamabad, Pakistan',
    href: null,
  },
  {
    icon: <MessageSquare size={22} />,
    label: 'Open to Roles',
    value: 'AI/ML · Full Stack · Data Science',
    href: null,
  },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" className="section-padding bg-slate-900" ref={ref}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-blue-900/30 text-blue-400 text-sm font-semibold mb-4 border border-blue-800">
            Contact
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="mt-4 text-slate-400 max-w-lg mx-auto">
            Feel free to reach out for collaborations, job opportunities, or just a friendly hello.
          </p>
        </motion.div>

        {/* Contact cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {contactItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="bg-slate-800/60 border border-slate-700 rounded-2xl p-5 flex items-start gap-4 hover:border-blue-700/60 hover:shadow-lg hover:shadow-blue-900/30 transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-md shadow-blue-500/25">
                {item.icon}
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-500 font-medium mb-1">{item.label}</p>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-slate-200 hover:text-blue-400 transition-colors break-all"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-sm font-semibold text-slate-200">{item.value}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Availability banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ background: 'linear-gradient(135deg, #1e3a5f, #1e40af)' }}
        >
          <div>
            <h4 className="text-white font-bold text-lg mb-1">Currently Available for Work</h4>
            <p className="text-blue-200 text-sm">
              Open to AI Engineering, Full Stack, and Data Science roles.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-300 animate-pulse" />
            <span className="text-blue-100 text-sm font-semibold">Available Now</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
