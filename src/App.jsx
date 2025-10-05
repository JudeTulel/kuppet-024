import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import InfrastructureProjects from './components/InfrastructureProjects'
import StrategicGoals from './components/StrategicGoals'
import Statistics from './components/Statistics'
import Testimonials from './components/Testimonials'
import CallToAction from './components/CallToAction'
import Footer from './components/Footer'
import './App.css'

function App() {
  useEffect(() => {
    // Smooth scrolling for anchor links
    const handleSmoothScroll = (e) => {
      const href = e.target.getAttribute('href')
      if (href && href.startsWith('#')) {
        e.preventDefault()
        const element = document.querySelector(href)
        if (element) {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          })
        }
      }
    }

    // Add event listeners to all anchor links
    const links = document.querySelectorAll('a[href^="#"]')
    links.forEach(link => {
      link.addEventListener('click', handleSmoothScroll)
    })

    // Cleanup
    return () => {
      links.forEach(link => {
        link.removeEventListener('click', handleSmoothScroll)
      })
    }
  }, [])

  return (
    <motion.div 
      className="min-h-screen bg-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Header />
      
      <main>
        <HeroSection />
        
        {/* Welcome Section */}
        <motion.section 
          id="about"
          className="py-20 bg-gray-50"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, threshold: 0.1 }}
        >
          <div className="container mx-auto px-4 text-center">
            <motion.h2 
              className="text-4xl md:text-5xl font-bold text-gray-800 mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Welcome to KUPPET west pokot
            </motion.h2>
            <motion.p 
              className="text-xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Welcome to the unofficial KUPPET west pokot Branch website—your trusted platform for information 
              service delivery for teachers in post-primary institutions. As part of the national Kenya Union 
              of Post Primary Education Teachers (KUPPET), our mission is to champion the rights and welfare 
              of our members through effective representation, meaningful dialogue, and professional development.
            </motion.p>
            
            <motion.div
              className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-green-600 mb-6">
                TEAM REFORMS ADMINISTRATION STRATEGIC PLAN
              </h3>
              <p className="text-lg text-gray-700 mb-6">
                Given your mandate through the ballot, by <strong>VOTING us</strong>, in the 
                <strong> 2025/2026 KUPPET ELECTIONS</strong>, we will accomplish the following goals 
                to improve the welfare of teachers in west pokot County.
              </p>
            </motion.div>
          </div>
        </motion.section>

        <InfrastructureProjects />
        <StrategicGoals />
        <Statistics />
        <Testimonials />
        <CallToAction />
      </main>
      
      <Footer />

      {/* Loading Overlay (optional) */}
      <motion.div
        className="fixed inset-0 bg-green-600 z-50 flex items-center justify-center"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        style={{ pointerEvents: 'none' }}
      >
        <motion.div
          className="text-white text-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-green-600 font-bold text-2xl">K</span>
          </div>
          <h2 className="text-2xl font-bold">KUPPET west pokot</h2>
          <p className="text-lg opacity-90">Advocating for Teachers' Rights</p>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default App
