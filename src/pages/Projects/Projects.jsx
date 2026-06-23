import ProjectCard from '../../components/ProjectCard/ProjectCard'
import { motion } from 'framer-motion'
import './Projects.css'

const projects = [
  {
    title: 'ZeroTox',
    subtitle: 'Zero Toxins. Zero Casualties.',
    features: [
      'Smart helmet monitoring system',
      'Multi-gas detection sensors',
      'Real-time alerts & notifications',
      'Mesh communication network',
      'Emergency evacuation support',
    ],
    tech: ['IoT', 'Sensors', 'Mesh Networking', 'Embedded Systems'],
  },
  {
    title: 'VoltIQ',
    subtitle: 'Real-Time Energy Demand Analytics & Forecasting',
    features: [
      '94.2% prediction accuracy',
      'Random Forest & XGBoost models',
      'LSTM neural network integration',
      'Real-time data updates',
      'Weather API integration',
      'Interactive dashboards',
    ],
    tech: ['React', 'Flask', 'Python', 'Machine Learning'],
  },
  {
    title: 'LeafSense',
    subtitle: 'AI-Powered Plant Disease Identification',
    features: [
      'CNN-based deep learning models',
      '15 disease classes supported',
      '90% classification accuracy',
      'Image analysis pipeline',
      'REST API backend',
      'Treatment recommendations',
    ],
    tech: ['TensorFlow', 'Flask', 'React', 'Redux', 'CNN'],
  },
]

export default function Projects() {
  return (
    <main className="section" style={{ paddingTop: '100px' }}>
      <div className="container">
        <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          My <span>Projects</span>
        </motion.h2>
        <p className="section-subtitle">Things I have built</p>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <ProjectCard key={i} {...p} />
          ))}
        </div>
      </div>
    </main>
  )
}
