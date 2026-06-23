import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaLinkedin, FaGithub, FaEnvelope, FaDownload } from 'react-icons/fa'
import './Home.css'

const roles = ['MERN Developer', 'AI Enthusiast', 'Problem Solver', 'Open Source Learner']

export default function Home() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const current = roles[roleIdx]
    let timeout
    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
      } else {
        timeout = setTimeout(() => setTyping(false), 1500)
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
      } else {
        setRoleIdx((roleIdx + 1) % roles.length)
        setTyping(true)
      }
    }
    return () => clearTimeout(timeout)
  }, [displayed, typing, roleIdx])

  return (
    <main className="home">
      <div className="home-container">
        <motion.div
          className="home-text"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="home-greeting">Hello, I'm</p>
          <h1 className="home-name">Shairaj N</h1>
          <p className="home-role-static">Computer Science Engineering Student</p>
          <p className="home-typing">
            <span>{displayed}</span><span className="cursor">|</span>
          </p>
          <p className="home-desc">
            Full Stack Developer passionate about building scalable web apps, AI/ML solutions, and innovative software products.
          </p>
          <div className="home-btns">
            <a href="/resume/SHAIRAJ N Resume.pdf" download className="btn btn-primary">
              <FaDownload /> Download Resume
            </a>
            <Link to="/projects" className="btn btn-outline">View Projects</Link>
          </div>
          <div className="home-socials">
            <a href="https://linkedin.com/in/shairajn" target="_blank" rel="noreferrer"><FaLinkedin /></a>
            <a href="https://github.com/shairajn" target="_blank" rel="noreferrer"><FaGithub /></a>
            <a href="mailto:shairajn@email.com"><FaEnvelope /></a>
          </div>
        </motion.div>

        <motion.div
          className="home-image"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="home-img-wrapper">
            <img src="/profile.jpeg" alt="Shairaj N" />
          </div>
          <div className="home-img-ring" />
        </motion.div>
      </div>

      <motion.div
        className="home-stats"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        {[
          { val: '3+', label: 'Major Projects' },
          { val: '900+', label: 'SkillRack Problems' },
          { val: '100+', label: 'LeetCode Problems' },
          { val: '25+', label: 'Certificates' },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <span className="stat-val">{s.val}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </motion.div>
    </main>
  )
}
