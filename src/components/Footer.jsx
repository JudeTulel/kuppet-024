import { motion } from 'framer-motion'
import { 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  ArrowUp,
  ExternalLink
} from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const footerLinks = {
    'Quick Links': [
      { name: 'Home', href: '#home' },
      { name: 'About Us', href: '#about' },
      { name: 'Membership', href: '#membership' },
      { name: 'News & Media', href: '#news' }
    ],
    'Services': [
      { name: 'Legal Support', href: '#legal' },
      { name: 'Professional Development', href: '#development' },
      { name: 'Welfare Programs', href: '#welfare' },
      { name: 'Training Workshops', href: '#training' }
    ],
    'Resources': [
      { name: 'Member Portal', href: '#portal' },
      { name: 'Documents', href: '#documents' },
      { name: 'Forms & Applications', href: '#forms' },
      { name: 'FAQs', href: '#faqs' }
    ]
  }

  const socialLinks = [
    { icon: Facebook, href: '#', color: 'hover:text-blue-500' },
    { icon: Twitter, href: '#', color: 'hover:text-blue-400' },
    { icon: Instagram, href: '#', color: 'hover:text-pink-500' },
    { icon: Linkedin, href: '#', color: 'hover:text-blue-600' }
  ]

  return (
    <footer className="bg-gray-900 text-white relative">
      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-green-600 hover:bg-green-700 text-white p-3 rounded-full shadow-lg transition-colors"
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <ArrowUp size={24} />
      </motion.button>

      <div className="container mx-auto px-4 pt-16 pb-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Organization Info */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-3 mb-6">
               <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center overflow-hidden">
              <img src="/kUPPETwEST.png" alt="KUPPET West Pokot Logo" className="w-20 h-20 object-contain" />
            </div>
              <div>
                <h3 className="text-xl font-bold text-green-400">KUPPET</h3>
                <p className="text-sm text-gray-400">WEST POKOT BRANCH</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Advocating for teachers' rights and welfare across west pokot County. 
              Together we build a stronger educational foundation for our community.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-green-400" />
                <span className="text-gray-300">+254 712 345 678</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-green-400" />
                <span className="text-gray-300">info@kuppetwestpokot.co.ke</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={18} className="text-green-400" />
                <span className="text-gray-300">west pokot County, Kenya</span>
              </div>
            </div>
          </motion.div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-white mb-6">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <motion.a
                      href={link.href}
                      className="text-gray-300 hover:text-green-400 transition-colors flex items-center group"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <span>{link.name}</span>
                      <ExternalLink size={14} className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <motion.div
          className="bg-gray-800 rounded-2xl p-8 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="text-center md:text-left md:flex md:items-center md:justify-between">
            <div className="mb-6 md:mb-0">
              <h4 className="text-2xl font-bold text-white mb-2">Stay Updated</h4>
              <p className="text-gray-300">Get the latest news and updates from KUPPET west pokot</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:border-green-400 focus:outline-none flex-1"
              />
              <motion.button
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Social Links & Copyright */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Social Media Links */}
            <motion.div
              className="flex space-x-6 mb-6 md:mb-0"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    className={`text-gray-400 ${social.color} transition-colors p-2 rounded-full hover:bg-gray-800`}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <IconComponent size={24} />
                  </motion.a>
                )
              })}
            </motion.div>

            {/* Copyright */}
            <motion.div
              className="text-center md:text-right"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <p className="text-gray-400 mb-2">
                © 2025 KUPPET west pokot Branch. All rights reserved.
              </p>
              <p className="text-sm text-gray-500">
                Built with ❤️ for teachers by teachers
              </p>
            </motion.div>
          </div>
        </div>

        {/* Disclaimer */}
        <motion.div
          className="mt-8 p-6 bg-yellow-900/20 border border-yellow-600/30 rounded-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          viewport={{ once: true }}
        >
          <h5 className="text-yellow-400 font-semibold mb-2">DISCLAIMER</h5>
          <p className="text-gray-300 text-sm leading-relaxed">
            This website is not an official platform of KUPPET. It has been created solely for information sharing and campaign purposes. 
            While every effort is made to ensure the accuracy of the content, it does not represent the official views or operations of KUPPET. 
            We understand and respect copyright laws, and any content used herein is solely for informational purposes as bona fide union members. 
            Should we be elected, this platform will be transformed into an official communication and service channel.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
