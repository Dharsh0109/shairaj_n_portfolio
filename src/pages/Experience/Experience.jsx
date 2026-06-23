import { motion } from 'framer-motion'
import { FaBriefcase } from 'react-icons/fa'
import './Experience.css'

export default function Experience() {
  return (
    <main className="section" style={{ paddingTop: '100px' }}>
      <div className="container">
        <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          Internship <span>Experience</span>
        </motion.h2>
        <p className="section-subtitle">Hands-on industry experience</p>

        <motion.div
          className="exp-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="exp-header">
            <div className="exp-icon"><FaBriefcase /></div>
            <div>
              <h3 className="exp-title">MERN Stack Web Development Intern</h3>
              <p className="exp-org">Aptitude Guru Hem</p>
            </div>
          </div>
          <ul className="exp-points">
            <li>Built real-time web application with live data updates</li>
            <li>Developed RESTful APIs using Node.js and Express.js</li>
            <li>Used MongoDB for efficient data management and schema design</li>
            <li>Developed responsive React frontend with reusable components</li>
            <li>Implemented full stack features end-to-end</li>
            <li>Followed industry-standard coding practices and version control</li>
          </ul>
          <div className="exp-tech">
            {['MongoDB', 'Express.js', 'React.js', 'Node.js'].map((t, i) => (
              <span key={i} className="badge">{t}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  )
}
