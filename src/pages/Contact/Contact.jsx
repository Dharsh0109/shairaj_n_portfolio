import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaLinkedin, FaGithub, FaEnvelope, FaUser, FaPaperPlane, FaPhone } from 'react-icons/fa'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required.'
    if (!form.email.trim()) e.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.'
    if (!form.message.trim()) e.message = 'Message is required.'
    return e
  }

  const handleSubmit = e => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <main className="section" style={{ paddingTop: '100px' }}>
      <div className="container">
        <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          Get In <span>Touch</span>
        </motion.h2>
        <p className="section-subtitle">Have a question or want to work together?</p>

        <div className="contact-grid">
          {/* Info */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="contact-info-title">Contact Info</h3>
            <p className="contact-info-desc">
              I'm currently open to internship opportunities and collaborative projects. Feel free to reach out!
            </p>
            <div className="contact-links">
              <a href="tel:+916382546535" className="contact-link">
                <span className="contact-link-icon"><FaPhone /></span>
                <span>+91 6382546535</span>
              </a>
              <a href="mailto:shairajn@email.com" className="contact-link">
                <span className="contact-link-icon"><FaEnvelope /></span>
                <span>shairajn@email.com</span>
              </a>
              <a href="https://linkedin.com/in/shairajn" target="_blank" rel="noreferrer" className="contact-link">
                <span className="contact-link-icon"><FaLinkedin /></span>
                <span>linkedin.com/in/shairajn</span>
              </a>
              <a href="https://github.com/shairajn" target="_blank" rel="noreferrer" className="contact-link">
                <span className="contact-link-icon"><FaGithub /></span>
                <span>github.com/shairajn</span>
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            className="contact-form-wrap"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {sent ? (
              <div className="contact-success">
                <FaPaperPlane className="success-icon" />
                <h3>Message Sent!</h3>
                <p>Thanks for reaching out. I'll get back to you soon.</p>
                <button className="btn btn-primary" onClick={() => setSent(false)}>Send Another</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="name"><FaUser /> Name</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    className={errors.name ? 'input-error' : ''}
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email"><FaEnvelope /> Email</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    className={errors.email ? 'input-error' : ''}
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Your message..."
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    className={errors.message ? 'input-error' : ''}
                  />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn-primary contact-submit">
                  <FaPaperPlane /> Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </main>
  )
}
