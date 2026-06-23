import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'

const Home = lazy(() => import('./pages/Home/Home'))
const About = lazy(() => import('./pages/About/About'))
const Education = lazy(() => import('./pages/Education/Education'))
const Experience = lazy(() => import('./pages/Experience/Experience'))
const Projects = lazy(() => import('./pages/Projects/Projects'))
const Skills = lazy(() => import('./pages/Skills/Skills'))
const Certifications = lazy(() => import('./pages/Certifications/Certifications'))
const Achievements = lazy(() => import('./pages/Achievements/Achievements'))
const Contact = lazy(() => import('./pages/Contact/Contact'))

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Suspense fallback={<div className="page-loader">Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/education" element={<Education />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/certifications" element={<Certifications />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
      <Footer />
    </BrowserRouter>
  )
}

export default App
