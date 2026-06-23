import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-name">SHAIRAJ N</p>
        <div className="footer-links">
          <a href="https://linkedin.com/in/shairajn" target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a>
          <a href="https://github.com/shairajn" target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>
          <a href="mailto:shairajn@email.com"><FaEnvelope /> Email</a>
        </div>
        <p className="footer-copy">© 2026 Shairaj N. All Rights Reserved.</p>
      </div>
    </footer>
  )
}
