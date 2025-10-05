import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Search, Menu, X, Phone, Mail, Facebook, Twitter } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Membership', href: '#membership' },
    { name: 'News & Media', href: '#news' },
    { name: 'Resources', href: '#resources' },
    { name: 'Contact', href: '#contact' }
  ]

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50 ">
      {/* Top Bar */}
      <div className="bg-green-600 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Phone size={14} />
              <span>+254 712 345 678</span>
            </div>
            <div className="flex items-center space-x-1">
              <Mail size={14} />
              <span>info@kuppetwestpokot.co.ke</span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Facebook size={16} className="hover:text-blue-300 cursor-pointer transition-colors" />
            <Twitter size={16} className="hover:text-[gold] cursor-pointer transition-colors" />
            <Button variant="outline" size="sm" className="border-white bg-[white] text-[gold] hover:bg-white hover:text-green-600">
              Member Login
            </Button>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center overflow-hidden">
              <img src="/kUPPETwEST.png" alt="KUPPET West Pokot Logo" className="w-20 h-20 object-contain" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-green-600">KUPPET</h1>
              <p className="text-sm text-gray-600">WEST POKOT</p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-green-600 font-medium transition-colors relative group"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 transition-all group-hover:w-full"></span>
              </motion.a>
            ))}
          </nav>

          {/* Search and Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="hidden md:flex">
              <Search size={18} />
            </Button>
            
            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.nav
            className="md:hidden mt-4 pb-4 border-t pt-4"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                className="block py-2 text-gray-700 hover:text-green-600 font-medium transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </motion.a>
            ))}
            <div className="mt-4 pt-4 border-t">
              <Button variant="outline" size="sm" className="w-full">
                <Search size={18} className="mr-2" />
                Search
              </Button>
            </div>
          </motion.nav>
        )}
      </div>
    </header>
  )
}

export default Header
