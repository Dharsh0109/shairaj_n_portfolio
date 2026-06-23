import CertificationCard from '../../components/CertificationCard/CertificationCard'
import { motion } from 'framer-motion'
import './Certifications.css'

const certs = [
  { name: 'C Programming Training', issuer: 'SkillRack', score: '95%' },
  { name: 'C++ Programming Training', issuer: 'SkillRack', score: '89%' },
  { name: 'Mastering Data Structures and Algorithms', issuer: 'Online Course' },
  { name: 'C Programming', issuer: 'IIT Bombay (NPTEL)', score: '72.50%' },
  { name: 'C++ Programming', issuer: 'IIT Bombay (NPTEL)', score: '72.50%' },
  { name: 'JavaScript Fundamentals', issuer: 'Udemy' },
  { name: 'Python Fundamentals', issuer: 'Udemy' },
  { name: 'Java Oracle Badge', issuer: 'Oracle' },
  { name: 'React JS', issuer: 'Udemy' },
]

export default function Certifications() {
  return (
    <main className="section" style={{ paddingTop: '100px' }}>
      <div className="container">
        <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          My <span>Certifications</span>
        </motion.h2>
        <p className="section-subtitle">Courses and certifications completed</p>

        <div className="certs-grid">
          {certs.map((c, i) => (
            <CertificationCard key={i} {...c} />
          ))}
        </div>
      </div>
    </main>
  )
}
