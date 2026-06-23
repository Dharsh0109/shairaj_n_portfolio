import { motion } from 'framer-motion'
import './SkillCard.css'

export default function SkillCard({ category, skills }) {
  return (
    <motion.div
      className="skill-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <h3 className="skill-cat">{category}</h3>
      <div className="skill-list">
        {skills.map((s, i) => (
          <div key={i} className="skill-item">
            <div className="skill-label">
              <span>{s.name}</span>
              {s.level && <span className="skill-pct">{s.level}%</span>}
            </div>
            {s.level && (
              <div className="skill-bar-bg">
                <motion.div
                  className="skill-bar-fill"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  )
}
