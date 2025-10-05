import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, Calendar, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [showModal, setShowModal] = useState(true)
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  const slides = [
    {
      id: 1,
      title: "Advocating for Teachers' Rights",
      subtitle: "KUPPET west pokot is committed to championing the rights and welfare of all teachers.",
      image: "/banner1.jpg"
    },
    {
      id: 2,
      title: "Building Better Infrastructure",
      subtitle: "Working towards modern facilities and resources for our educational community.",
      image: "/infrastructure.jpg"
    },
    {
      id: 3,
      title: "Professional Development",
      subtitle: "Empowering teachers through continuous learning and career advancement opportunities.",
      image: "/banner3.jpg"
    },
    {
      id: 4,
      title: "Teachers' Welfare",
      subtitle: "Ensuring fair compensation and comprehensive benefits for all our members.",
      image: "/welfare.jpg"
    },
    {
      id: 5,
      title: "Unity and Strength",
      subtitle: "Together we stand stronger in advocating for educational excellence.",
      image: "/banner4.jpg"
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  // Countdown timer for election
  useEffect(() => {
    const electionDate = new Date('2026-02-15T00:00:00').getTime()

    const countdownTimer = setInterval(() => {
      const now = new Date().getTime()
      const distance = electionDate - now

      if (distance > 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24))
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
        const seconds = Math.floor((distance % (1000 * 60)) / 1000)

        setTimeLeft({ days, hours, minutes, seconds })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        clearInterval(countdownTimer)
      }
    }, 1000)

    return () => clearInterval(countdownTimer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  return (
    <section id="home" className="relative  overflow-hidden bg-[gold]" style={{height:'70vh'}}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
        >
          <div className="absolute inset-0">
            <img
              src={slides[currentSlide].image}
              alt={slides[currentSlide].title}
              className="w-full h-full object-cover opacity-80"
            />
          </div>
          
          <div className="relative z-10 h-full flex items-center justify-center text-center  text-s-black text-shadow-lg text-[green] ">
            <div className="container  px-1 py-1 bg-white/50">

             
              <motion.h1
                className="text-4xl md:text-6xl font-bold mb-6 "
                style={{ textShadow: '6px 6px 12px rgba(255, 255, 255, 155)', }}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                {slides[currentSlide].title}
              </motion.h1>
              <motion.p
                className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-shadow-white"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                {slides[currentSlide].subtitle}
              </motion.p>
             </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:bg-white hover:bg-opacity-20 z-20"
        onClick={prevSlide}
      >
        <ChevronLeft size={24} />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:bg-white hover:bg-opacity-20 z-20"
        onClick={nextSlide}
      >
        <ChevronRight size={24} />
      </Button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-white' : 'bg-white bg-opacity-50'
            }`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center">
          <span className="text-sm mb-2">Scroll Down</span>
          <div className="w-0.5 h-8 bg-white opacity-50"></div>
        </div>
      </motion.div>

      {/* Election Countdown Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="sm:max-w-4xl max-w-[95vw] mx-4 p-0 overflow-hidden">
          {/* Close button */}
          <button
            onClick={() => setShowModal(false)}
            className="absolute right-3 top-3 z-10 rounded-full p-1 text-gray-700 hover:bg-black/10"
            aria-label="Close"
          >
            <X size={20} />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left: Banner */}
            <div className="relative bg-white">
              <img
                src="/banner1.jpg"
                alt="KUPPET Elections banner"
                className="w-full h-full max-h-[520px] object-contain bg-white"
              />
            </div>

            {/* Right: Content */}
            <div className="p-6 md:p-8 bg-gradient-to-b from-yellow-300 to-yellow-100">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-2xl md:text-3xl font-extrabold text-green-700 leading-tight">
                  KUPPET Elections 2026
                </h3>
              </div>

              <p className="text-gray-700 leading-relaxed mb-6">
                We warmly invite you to the vote <span className="font-semibold">#TeamReforms</span>
                candidates on <span className="font-semibold">February 15th, 2026</span>. This marks a new dawn in
                our union leadership—driven by integrity, transparency, and true service. Start of our reform,
                empowerment, and growth. Come, stand with the team that stands with you. <span className="font-semibold">#TeamReforms</span>
                is ready—are you? Come One, Come All!
              </p>

              <h4 className="font-semibold text-gray-800 mb-3">Countdown to Elections:</h4>
              <div className="grid grid-cols-4 gap-3 mb-6">
                {[
                  { label: 'Days', value: timeLeft.days },
                  { label: 'Hours', value: timeLeft.hours },
                  { label: 'Minutes', value: timeLeft.minutes },
                  { label: 'Seconds', value: timeLeft.seconds },
                ].map((item) => (
                  <div key={item.label} className="bg-green-600 text-white rounded-xl p-4 text-center shadow">
                    <div className="text-3xl md:text-4xl font-extrabold">{item.value}</div>
                    <div className="text-xs md:text-sm opacity-90">{item.label}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 mb-6">
                <h5 className="font-semibold text-gray-800">Event Details:</h5>
                <div className="text-sm text-gray-700">
                  <span className="font-medium">Date:</span> February 15th, 2026
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <MapPin size={16} className="text-green-700" />
                  <span className="font-medium">Location:Mtelo Hall</span>
                  <span></span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button 
                  onClick={() => setShowModal(false)}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  Continue to Website
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => setShowModal(false)}
                  className="border-green-700 text-green-700 hover:bg-green-700 hover:text-white"
                >
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}

export default HeroSection
