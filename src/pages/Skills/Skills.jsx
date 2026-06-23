import SkillCard from '../../components/SkillCard/SkillCard'
import { motion } from 'framer-motion'
import './Skills.css'

const skillGroups = [
  {
    category: 'Languages',
    skills: [
      { name: 'JavaScript', level: 85 },
      { name: 'Java', level: 80 },
      { name: 'C++', level: 75 },
      { name: 'C', level: 75 },
    ],
  },
  {
    category: 'Frameworks & Libraries',
    skills: [
      { name: 'React JS', level: 85 },
      { name: 'Node JS', level: 80 },
      { name: 'Express JS', level: 80 },
      { name: 'Mongoose', level: 75 },
      { name: 'React Native', level: 65 },
    ],
  },
  {
    category: 'Databases',
    skills: [
      { name: 'MongoDB', level: 82 },
      { name: 'PostgreSQL', level: 70 },
    ],
  },
  {
    category: 'Cloud & DevOps',
    skills: [
      { name: 'AWS', level: 65 },
      { name: 'Vercel', level: 80 },
      { name: 'Netlify', level: 80 },
    ],
  },
  {
    category: 'Tools',
    skills: [
      { name: 'Git & GitHub', level: 88 },
      { name: 'Postman', level: 82 },
      { name: 'Cloudinary', level: 75 },
      { name: 'Render', level: 75 },
    ],
  },
]

export default function Skills() {
  return (
    <main className="section" style={{ paddingTop: '100px' }}>
      <div className="container">
        <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          My <span>Skills</span>
        </motion.h2>
        <p className="section-subtitle">Technologies I work with</p>

        <div className="skills-grid">
          {skillGroups.map((g, i) => (
            <SkillCard key={i} {...g} />
          ))}
        </div>
      </div>
    </main>
  )
}
