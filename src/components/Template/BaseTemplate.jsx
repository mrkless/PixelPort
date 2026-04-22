import { motion } from 'framer-motion'
import { Mail, Phone, ExternalLink } from 'lucide-react'

// Map font settings to actual Tailwind font families
const fontMap = {
  sans: 'font-sans',
  serif: 'font-serif',
  mono: 'font-mono'
}

export default function BaseTemplate({ data, settings }) {
  const { basicInfo, skills, projects, experience, contact } = data
  const primaryColor = settings?.theme?.primaryColor || '#10b981'
  const fontClass = fontMap[settings?.theme?.font] || 'font-sans'

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  }

  return (
    <div className={`min-h-full ${fontClass} text-gray-900 bg-white`} style={{ '--theme-color': primaryColor }}>
      {/* Header Section */}
      <header className="relative pt-24 pb-16 px-6 lg:px-12 flex flex-col items-center text-center max-w-4xl mx-auto">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }}>
          {basicInfo.profileImage ? (
            <img src={basicInfo.profileImage} alt={basicInfo.name} className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-white mb-6 bg-gray-100" />
          ) : (
            <div className="w-32 h-32 rounded-full flex items-center justify-center text-4xl font-bold bg-gray-100 text-gray-400 mb-6 border-4 border-white shadow-sm">
              {basicInfo.name ? basicInfo.name.charAt(0).toUpperCase() : '?'}
            </div>
          )}
        </motion.div>

        <motion.h1
          className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {basicInfo.name || 'Your Name'}
        </motion.h1>

        <motion.h2
          className="text-xl md:text-2xl font-medium mb-6"
          style={{ color: primaryColor }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {basicInfo.title || 'Your Professional Title'}
        </motion.h2>

        <motion.p
          className="text-lg text-gray-600 max-w-2xl leading-relaxed"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {basicInfo.bio || 'Your bio goes here.'}
        </motion.p>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 lg:px-12 pb-24 space-y-24">

        {/* Skills Section */}
        {skills && skills.length > 0 && (
          <motion.section
            variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <div className="w-6 h-1 rounded-full" style={{ backgroundColor: primaryColor }}></div>
              Skills
            </h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, i) => (
                <motion.span
                  key={i}
                  variants={itemVariants}
                  className="px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-transform hover:-translate-y-1"
                  style={{ backgroundColor: `${primaryColor}15`, color: primaryColor }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.section>
        )}

        {/* Experience Section */}
        {experience && experience.length > 0 && (
          <motion.section variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <div className="w-6 h-1 rounded-full" style={{ backgroundColor: primaryColor }}></div>
              Experience
            </h3>
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
              {experience.map((exp, i) => (
                <motion.div key={i} variants={itemVariants} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-gray-100 text-gray-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10" style={{ color: primaryColor }}>
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: primaryColor }}></div>
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2">
                      <h4 className="text-lg font-bold text-gray-900">{exp.role || 'Role'}</h4>
                      <span className="text-sm font-medium text-gray-500 bg-gray-50 px-2 py-1 rounded-md">{exp.duration || 'Duration'}</span>
                    </div>
                    <div className="text-base font-semibold mb-3" style={{ color: primaryColor }}>{exp.company || 'Company'}</div>
                    <p className="text-gray-600 text-sm whitespace-pre-wrap">{exp.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Projects Section */}
        {projects && projects.length > 0 && (
          <motion.section variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <div className="w-6 h-1 rounded-full" style={{ backgroundColor: primaryColor }}></div>
              Projects
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((project, i) => (
                <motion.div key={i} variants={itemVariants} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                  <div className="h-48 bg-gray-100 relative overflow-hidden flex items-center justify-center text-gray-400">
                    {project.image ? (
                      <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-200 flex items-center justify-center font-mono text-xl font-bold text-gray-300">
                        {project.title || 'Project'}
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gray-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button className="px-6 py-2 bg-white text-gray-900 font-medium rounded-full flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                        <span>View</span> <ExternalLink size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 mb-2">{project.title || 'Project Title'}</h4>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-3">{project.description || 'Project description goes here.'}</p>
                    <div className="flex flex-wrap gap-2 text-xs font-medium text-gray-500">
                      {project.techStack && project.techStack.split(',').map((tech, idx) => (
                        <span key={idx} className="bg-gray-50 px-2 py-1 rounded-md border border-gray-200">{tech.trim()}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Contact Section */}
        <motion.section variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="bg-gray-50 rounded-3xl p-8 md:p-12 text-center">
          <h3 className="text-2xl font-bold mb-4">Let's Work Together</h3>
          <p className="text-gray-600 mb-8 max-w-lg mx-auto">Feel free to reach out for collaborations or just a friendly hello. I'm always open to discussing new opportunities.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {contact.email && (
              <a href={`mailto:${contact.email}`} className="flex items-center gap-2 px-6 py-3 rounded-full text-white font-medium shadow-md transition-transform hover:-translate-y-1" style={{ backgroundColor: primaryColor }}>
                <Mail size={18} />
                {contact.email}
              </a>
            )}
            {contact.phone && (
              <a href={`tel:${contact.phone}`} className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-gray-700 font-medium border border-gray-200 shadow-sm transition-transform hover:-translate-y-1 hover:border-gray-300">
                <Phone size={18} />
                {contact.phone}
              </a>
            )}
          </div>
        </motion.section>

      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-gray-500 border-t border-gray-100">
        <p>© {new Date().getFullYear()} {basicInfo.name || 'Your Name'}. Built with PixelPort.</p>
      </footer>
    </div>
  )
}
