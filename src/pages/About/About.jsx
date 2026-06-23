import { motion } from 'framer-motion'
import { FaCode, FaBrain, FaPuzzlePiece, FaUsers, FaBook } from 'react-icons/fa'
import './About.css'

const highlights = [
  { icon: <FaCode />, label: 'MERN Stack Developer' },
  { icon: <FaBrain />, label: 'AI/ML Enthusiast' },
  { icon: <FaPuzzlePiece />, label: 'Problem Solver' },
  { icon: <FaUsers />, label: 'Team Player' },
  { icon: <FaBook />, label: 'Continuous Learner' },
]

const stats = [
  { val: '3+', label: 'Major Projects' },
  { val: '900+', label: 'SkillRack Problems' },
  { val: '100+', label: 'LeetCode Problems' },
  { val: '25+', label: 'Certificates' },
]

export default function About() {
  return (
    <main className="section" style={{ paddingTop: '100px' }}>
      <div className="container">
        <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          About <span>Me</span>
        </motion.h2>
        <p className="section-subtitle">Get to know me better</p>

        <div className="about-grid">
          <motion.div className="about-text" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p>
              Computer Science Engineering student passionate about full-stack web development, artificial intelligence, machine learning, and scalable software solutions.
            </p>
            <p>
              I have practical experience in MERN stack development and has built innovative projects in energy forecasting, worker safety, and AI-based disease detection.
            </p>
            <div className="about-highlights">
              {highlights.map((h, i) => (
                <motion.div
                  key={i}
                  className="highlight-chip"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <span className="highlight-icon">{h.icon}</span>
                  {h.label}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div className="about-stats" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            {stats.map((s, i) => (
              <motion.div
                key={i}
                className="about-stat-card"
                whileHover={{ scale: 1.04 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <span className="about-stat-val">{s.val}</span>
                <span className="about-stat-label">{s.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </main>
  )
}
