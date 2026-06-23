import { motion } from 'framer-motion'
import { FaTrophy, FaStar, FaCode } from 'react-icons/fa'
import './Achievements.css'

const achievements = [
  {
    icon: <FaStar />,
    title: 'Student Lead – Media & Branding',
    desc: 'Active member of the Design and Media Team, leading branding initiatives and digital content creation.',
    color: '#f59e0b',
  },
  {
    icon: <FaTrophy />,
    title: 'Guidewire – Phase III Shortlisted',
    desc: 'Selected and shortlisted for Phase III of the Guidewire program, demonstrating exceptional technical aptitude.',
    color: '#6366f1',
  },
  {
    icon: <FaCode />,
    title: '900+ SkillRack Problems',
    desc: 'Solved over 900 problems on SkillRack, demonstrating strong problem-solving and algorithmic thinking.',
    color: '#2563eb',
  },
  {
    icon: <FaCode />,
    title: '100+ LeetCode Problems',
    desc: 'Solved over 100 problems on LeetCode, covering a range of data structures and algorithms.',
    color: '#16a34a',
  },
  {
    icon: <FaTrophy />,
    title: '25+ Certifications',
    desc: 'Earned 25+ certifications across programming, web development, cloud, and AI domains.',
    color: '#dc2626',
  },
]

export default function Achievements() {
  return (
    <main className="section" style={{ paddingTop: '100px' }}>
      <div className="container">
        <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          My <span>Achievements</span>
        </motion.h2>
        <p className="section-subtitle">Milestones and recognitions</p>

        <div className="ach-grid">
          {achievements.map((a, i) => (
            <motion.div
              key={i}
              className="ach-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              whileHover={{ y: -5 }}
            >
              <div className="ach-icon" style={{ background: a.color + '18', color: a.color }}>
                {a.icon}
              </div>
              <h3 className="ach-title">{a.title}</h3>
              <p className="ach-desc">{a.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  )
}
