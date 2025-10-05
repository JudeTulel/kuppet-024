import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Bus, Building } from 'lucide-react'

const InfrastructureProjects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0.1 })

  const projects = [
    {
      id: 1,
      title: "Union Bus Purchase",
      description: "We will work towards the acquisition of a modern union bus, ensuring it is available for union activities, conferences, educational tours, and member transport needs. This will reduce costs for our members and provide reliable transportation for all union events.",
      image: "/bus.jpg",
      icon: Bus,
      features: [
        "Modern and comfortable seating",
        "Available for union activities",
        "Educational tours and conferences",
        "Reduced transport costs for members"
      ]
    },
    {
      id: 2,
      title: "Union Plaza Construction",
      description: "We aim to build a modern Union Plaza that will serve as a hub for our operations, offering office space, conference facilities, and generating revenue to support union services. This state-of-the-art facility will become the pride of west pokot teachers.",
      image: "https://tse3.mm.bing.net/th/id/OIP.Cq0bmHPC2eiC8k0UiQvSBgHaEU?cb=12&w=867&h=505&rs=1&pid=ImgDetMain&o=7&rm=3",
      icon: Building,
      features: [
        "Modern office spaces",
        "Conference and meeting facilities",
        "Revenue generation opportunities",
        "Central hub for union operations"
      ]
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  return (
    <section className="py-20 bg-white" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Key Infrastructure Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Building the foundation for a stronger union through strategic infrastructure investments
          </p>
        </motion.div>

        <motion.div
          className="space-y-20"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {projects.map((project, index) => {
            const IconComponent = project.icon
            const isEven = index % 2 === 0

            return (
              <motion.div
                key={project.id}
                className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}
                variants={itemVariants}
              >
                {/* Image Section */}
                <div className="flex-1">
                  <motion.div
                    className="relative overflow-hidden rounded-2xl shadow-2xl"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-80 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <div className="flex items-center space-x-2">
                        <div className="bg-green-600 p-2 rounded-lg">
                          <IconComponent size={24} />
                        </div>
                        <span className="font-semibold text-lg">{project.title}</span>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Content Section */}
                <div className="flex-1">
                  <motion.div
                    className="space-y-6"
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? 50 : -50 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="bg-green-600 text-white p-3 rounded-xl">
                        <IconComponent size={28} />
                      </div>
                      <h3 className="text-3xl font-bold text-gray-800">{project.title}</h3>
                    </div>

                    <p className="text-lg text-gray-600 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="space-y-3">
                      <h4 className="text-xl font-semibold text-gray-800">Key Features:</h4>
                      <ul className="space-y-2">
                        {project.features.map((feature, featureIndex) => (
                          <motion.li
                            key={featureIndex}
                            className="flex items-center space-x-3"
                            initial={{ opacity: 0, x: -20 }}
                            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                            transition={{ duration: 0.5, delay: 0.4 + featureIndex * 0.1 }}
                          >
                            <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                            <span className="text-gray-700">{feature}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <motion.div
                      className="pt-4"
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      transition={{ duration: 0.6, delay: 0.8 }}
                    >
                      <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded-r-lg">
                        <p className="text-green-800 font-medium">
                          This project will significantly enhance our capacity to serve our members and strengthen our union's presence in west pokot County.
                        </p>
                      </div>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <div className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">Support Our Infrastructure Development</h3>
            <p className="text-lg mb-6 opacity-90">
              Your support and participation help us build a stronger foundation for all teachers in west pokot County.
            </p>
            <motion.button
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3 rounded-lg transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Involved Today
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default InfrastructureProjects
