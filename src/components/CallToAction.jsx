import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Users, Shield, TrendingUp } from 'lucide-react'

const CallToAction = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0.2 })

  const teamMembers = [
    {
      name: "Anthony Merisia",
      position: "Executive Secretary",
      image: "/antony.jpg",
      color: "bg-green-600"
    },
    {
      name: "Patrick Tulel",
      position: "Organising Secretary",
      image: "/Patrick.jpg",
      color: "bg-yellow-500"
    },
    {
      name: "Robby Cherotich",
      position: "Gender Secretary",
      image: "https://via.placeholder.com/120x120/2196F3/FFFFFF?text=MM",
      color: "bg-blue-600"
    }
  ]

  const benefits = [
    {
      icon: Shield,
      title: "Legal Protection",
      description: "Professional legal support for all employment-related issues"
    },
    {
      icon: TrendingUp,
      title: "Career Growth",
      description: "Access to professional development and advancement opportunities"
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Join a network of over 5,000 teachers across west pokot County"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-green-600 via-green-700 to-blue-800 text-white relative overflow-hidden" ref={ref}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Main CTA Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Rallying Call to All Teachers of west pokot
          </h2>
          <motion.p className="text-xl md:text-2xl mb-8 opacity-90 max-w-4xl mx-auto">
            Fellow Educators, The time has come for us to rise together—not just as teachers, but as leaders, mentors, and changemakers. west pokot has always stood strong in unity and purpose, and today, we call on every teacher across our great county to stand with us in this crucial mission.
          </motion.p>
          <motion.div
            className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 max-w-3xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <motion.p className="text-lg mb-4">
              <strong>Your voice matters. Your presence is power. Your VOTE is the spark that can ignite real change.</strong>
            </motion.p>
            <motion.p className="text-lg">
              Let us come together with one purpose, one heart, and one voice—for the future of our profession and welfare.
            </motion.p>
          </motion.div>
        </motion.div>

        {/* Team Members */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 className="text-3xl font-bold text-center mb-12">Meet Your Leadership Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                className="text-center"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: 0.7 + index * 0.2 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="relative mb-6">
                  <motion.img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-white/20"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 ${member.color} text-white px-4 py-1 rounded-full text-sm font-semibold`}>
                    {member.position.split(' ')[0]}
                  </div>
                </div>
                <h4 className="text-xl font-bold mb-2">{member.name}</h4>
                <p className="text-lg opacity-90">{member.position}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <h3 className="text-3xl font-bold text-center mb-12">Why Join KUPPET west pokot?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon
              return (
                <motion.div
                  key={benefit.title}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-all duration-300"
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                  transition={{ duration: 0.6, delay: 1.2 + index * 0.2 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent size={32} />
                  </div>
                  <h4 className="text-xl font-bold mb-3">{benefit.title}</h4>
                  <p className="opacity-90">{benefit.description}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Final CTA Buttons */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 1.8 }}
        >
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <motion.button
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 py-4 rounded-lg text-lg flex items-center space-x-2 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Join KUPPET west pokot Today</span>
              <ArrowRight size={20} />
            </motion.button>
            <motion.button
              className="border-2 border-white text-white hover:bg-white hover:text-green-600 font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Us for More Info
            </motion.button>
          </div>
          
          <motion.p
            className="mt-8 text-lg opacity-90"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 2.2 }}
          >
            Together, we can make a difference in the education sector. 
            <br />
            <strong>Your future starts with your decision today.</strong>
          </motion.p>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 180, 360]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-16 h-16 bg-yellow-500/20 rounded-full"
        animate={{
          y: [0, 20, 0],
          rotate: [360, 180, 0]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </section>
  )
}

export default CallToAction
