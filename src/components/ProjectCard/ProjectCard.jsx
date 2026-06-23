import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import './ProjectCard.css'

export default function ProjectCard({ title, subtitle, features, tech, github, demo }) {
  return (
    <motion.div
      className="project-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -6 }}
    >
      <div className="pc-header">
        <h3 className="pc-title">{title}</h3>
        <p className="pc-subtitle">{subtitle}</p>
      </div>
      <ul className="pc-features">
        {features.map((f, i) => <li key={i}>{f}</li>)}
      </ul>
      <div className="pc-tech">
        {tech.map((t, i) => <span key={i} className="badge">{t}</span>)}
      </div>
      <div className="pc-actions">
        <a href={github || '#'} target="_blank" rel="noreferrer" className="btn btn-outline"><FaGithub /> GitHub</a>
        <a href={demo || '#'} target="_blank" rel="noreferrer" className="btn btn-primary"><FaExternalLinkAlt /> Live Demo</a>
      </div>
    </motion.div>
  )
}
