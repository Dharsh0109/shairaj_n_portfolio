import { motion } from 'framer-motion'
import { FaGraduationCap } from 'react-icons/fa'
import './Education.css'

const edu = [
  {
    degree: 'B.E Computer Science Engineering',
    institution: 'Sri Eshwar College of Engineering',
    period: '2024 – 2028',
    score: 'CGPA: 8.00 (1st Year)',
  },
  {
    degree: 'HSC (Higher Secondary)',
    institution: 'SVGV Matric Hr Sec School',
    period: '',
    score: '91.03%',
  },
  {
    degree: 'SSLC',
    institution: 'RVG Matric Hr Sec School',
    period: '',
    score: '86.66%',
  },
]

export default function Education() {
  return (
    <main className="section" style={{ paddingTop: '100px' }}>
      <div className="container">
        <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          My <span>Education</span>
        </motion.h2>
        <p className="section-subtitle">Academic background and qualifications</p>

        <div className="timeline">
          {edu.map((e, i) => (
            <motion.div
              key={i}
              className="timeline-item"
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <div className="timeline-dot"><FaGraduationCap /></div>
              <div className="timeline-card">
                <h3 className="tl-degree">{e.degree}</h3>
                <p className="tl-inst">{e.institution}</p>
                <div className="tl-meta">
                  {e.period && <span className="badge">{e.period}</span>}
                  <span className="badge" style={{ background: '#f0fdf4', color: '#16a34a', borderColor: '#bbf7d0' }}>{e.score}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  )
}
