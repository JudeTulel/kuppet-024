import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { 
  Building2, 
  Heart, 
  GraduationCap, 
  TrendingUp, 
  TreePine, 
  Users, 
  Shield, 
  Scale 
} from 'lucide-react'

const StrategicGoals = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0.1 })

  const goals = [
    {
      id: 1,
      title: "Infrastructural Development",
      description: "Build infrastructure that supports the union's activities and enhances the welfare of our members.",
      icon: Building2,
      color: "bg-blue-500"
    },
    {
      id: 2,
      title: "Teachers' Welfare",
      description: "Improve the quality of life for our members through enhanced welfare and support systems.",
      icon: Heart,
      color: "bg-red-500"
    },
    {
      id: 3,
      title: "Junior Secondary (JS) Independence",
      description: "Champion the specific needs of Junior Secondary School teachers and ensure they have the autonomy they need to succeed.",
      icon: GraduationCap,
      color: "bg-purple-500"
    },
    {
      id: 4,
      title: "Professional Development and Career Progression",
      description: "Create opportunities for professional growth, skill enhancement, and fair career advancement.",
      icon: TrendingUp,
      color: "bg-green-500"
    },
    {
      id: 5,
      title: "Teachers' Outdoor Activities",
      description: "Support teachers' personal development, wellness, and engagement in professional activities beyond the classroom.",
      icon: TreePine,
      color: "bg-emerald-500"
    },
    {
      id: 6,
      title: "Inclusivity and Equity for All",
      description: "Ensure that all teachers, regardless of gender, ability, background, or experience, have equal opportunities and support.",
      icon: Users,
      color: "bg-indigo-500"
    },
    {
      id: 7,
      title: "Transparency and Accountability",
      description: "Build trust with our members through open communication, transparent operations, and responsible leadership.",
      icon: Shield,
      color: "bg-cyan-500"
    },
    {
      id: 8,
      title: "Advocacy and Rights",
      description: "Justice and Protection for Every Educator",
      icon: Scale,
      color: "bg-orange-500"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section className="py-20 bg-gray-50" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Our Strategic Goals
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive approach to improving the welfare and professional development of teachers in west pokot County
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {goals.map((goal) => {
            const IconComponent = goal.icon
            return (
              <motion.div
                key={goal.id}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 group cursor-pointer"
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-start space-x-4">
                  <div className={`${goal.color} text-white p-3 rounded-lg group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <span className={`${goal.color} text-white text-sm font-bold px-2 py-1 rounded-full mr-2`}>
                        {goal.id}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3 group-hover:text-green-600 transition-colors">
                      {goal.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {goal.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* BBF Benefits Package */}
        <motion.div
          className="mt-16 bg-white rounded-xl shadow-lg p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h3 className="text-2xl font-bold text-green-600 mb-6 text-center">
            BBF Benefits Package
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-green-600">
                  <th className="text-left py-3 px-4 font-semibold text-gray-800">Beneficiary</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-800">Amount (KSh)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { beneficiary: 'Self', amount: '60,000' },
                  { beneficiary: 'Spouse', amount: '50,000' },
                  { beneficiary: 'Child', amount: '50,000' },
                  { beneficiary: 'Biological Parents', amount: '20,000' },
                  { beneficiary: 'Parents In-law', amount: '20,000' },
                  { beneficiary: 'Retirement Gift', amount: '10,000' }
                ].map((item, index) => (
                  <motion.tr
                    key={item.beneficiary}
                    className="border-b hover:bg-gray-50 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.4, delay: 1 + index * 0.1 }}
                  >
                    <td className="py-3 px-4 text-gray-700">{item.beneficiary}</td>
                    <td className="py-3 px-4 text-right font-semibold text-green-600">{item.amount}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default StrategicGoals
