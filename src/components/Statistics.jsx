import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { Users, Clock, BookOpen, School } from 'lucide-react'

const Statistics = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0.3 })

  const stats = [
    {
      id: 1,
      number: 5000,
      suffix: '+',
      title: 'Members',
      subtitle: 'Teachers across west pokot County',
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      id: 2,
      number: 25,
      suffix: '+',
      title: 'Years of Service',
      subtitle: 'Advocating for teachers\' rights',
      icon: Clock,
      color: 'bg-green-500'
    },
    {
      id: 3,
      number: 50,
      suffix: '+',
      title: 'Training Programs',
      subtitle: 'Professional development workshops annually',
      icon: BookOpen,
      color: 'bg-purple-500'
    },
    {
      id: 4,
      number: 300,
      suffix: '+',
      title: 'Schools Represented',
      subtitle: 'Across west pokot County',
      icon: School,
      color: 'bg-orange-500'
    }
  ]

  const incomeStats = [
    {
      title: 'Union Dues',
      amount: 3000000,
      period: 'per month',
      color: 'bg-green-600'
    },
    {
      title: 'BBF Collections',
      amount: 1200000,
      period: 'per month',
      color: 'bg-blue-600'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50" ref={ref}>
      <div className="container mx-auto px-4">
        {/* Main Statistics */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Our Impact in Numbers
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Measuring our success through the lives we've touched and the progress we've made
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <motion.div
                key={stat.id}
                className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className={`${stat.color} text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <IconComponent size={32} />
                </div>
                
                <AnimatedCounter
                  target={stat.number}
                  suffix={stat.suffix}
                  isInView={isInView}
                  delay={index * 0.1}
                />
                
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {stat.title}
                </h3>
                <p className="text-gray-600">
                  {stat.subtitle}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* Branch Income Estimates */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Branch Income Estimates
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {incomeStats.map((income, index) => (
              <motion.div
                key={income.title}
                className={`${income.color} text-white rounded-xl p-8 text-center`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, delay: 0.7 + index * 0.2 }}
                whileHover={{ scale: 1.05 }}
              >
                <h4 className="text-xl font-semibold mb-4">{income.title}</h4>
                <div className="mb-2">
                  <span className="text-3xl font-bold">KSh </span>
                  <AnimatedCounter
                    target={income.amount}
                    isInView={isInView}
                    delay={0.7 + index * 0.2}
                    className="text-3xl font-bold"
                    formatNumber={true}
                  />
                </div>
                <p className="text-lg opacity-90">{income.period}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">Be Part of Our Growing Community</h3>
            <p className="text-lg mb-6 opacity-90">
              Join thousands of teachers who trust KUPPET west pokot to advocate for their rights and welfare.
            </p>
            <motion.button
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3 rounded-lg transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Join Our Union Today
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Animated Counter Component
const AnimatedCounter = ({ target, suffix = '', isInView, delay = 0, className = '', formatNumber = false }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return

    const timer = setTimeout(() => {
      let start = 0
      const duration = 2000
      const increment = target / (duration / 16)

      const counter = setInterval(() => {
        start += increment
        if (start >= target) {
          setCount(target)
          clearInterval(counter)
        } else {
          setCount(Math.floor(start))
        }
      }, 16)

      return () => clearInterval(counter)
    }, delay * 1000)

    return () => clearTimeout(timer)
  }, [target, isInView, delay])

  const formatCount = (num) => {
    if (!formatNumber) return num
    return num.toLocaleString()
  }

  return (
    <div className={`text-4xl font-bold text-gray-800 mb-4 ${className}`}>
      {formatCount(count)}{suffix}
    </div>
  )
}

export default Statistics
