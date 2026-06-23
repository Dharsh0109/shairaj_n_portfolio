import { motion } from 'framer-motion'
import { FaCertificate } from 'react-icons/fa'
import './CertificationCard.css'

export default function CertificationCard({ name, issuer, score }) {
  return (
    <motion.div
      className="cert-card"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -4 }}
    >
      <FaCertificate className="cert-icon" />
      <div>
        <p className="cert-name">{name}</p>
        {issuer && <p className="cert-issuer">{issuer}</p>}
        {score && <span className="badge">{score}</span>}
      </div>
    </motion.div>
  )
}
