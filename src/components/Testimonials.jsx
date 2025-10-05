import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Quote, Star } from 'lucide-react'

const Testimonials = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0.2 })

  const testimonials = [
    {
      id: 1,
      name: "Robert Cherismoi",
      position: "Secondary School Teacher",
      school: "west pokot County",
      content: "KUPPET west pokot has been instrumental in advocating for better working conditions. Their support during my disciplinary case was invaluable, and I'm grateful for their professional guidance.",
      rating: 5,
      image: "https://via.placeholder.com/100x100/4CAF50/FFFFFF?text=JW"
    },
    {
      id: 2,
      name: "Peter Loseron",
      position: "Secondary School Teacher",
      school: "Karas Sub-County",
      content: "The union's commitment to professional development has transformed my career. The training programs and workshops have equipped me with modern teaching methodologies.",
      rating: 5,
      image: "https://via.placeholder.com/100x100/2196F3/FFFFFF?text=PK"
    },
    {
      id: 3,
      name: "Mary Cheruto",
      position: "Junior Secondary Teacher",
      school: "Kipkomo Sub-County",
      content: "As a JS teacher, I appreciate how KUPPET west pokot specifically addresses our unique challenges. Their advocacy for JS independence gives us hope for better working conditions.",
      rating: 5,
      image: "https://via.placeholder.com/100x100/FF9800/FFFFFF?text=MN"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
    <section className="py-20 bg-white" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            What Our Members Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from teachers across west pokot County about their experiences with KUPPET
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              className="bg-gray-50 rounded-2xl p-8 relative hover:shadow-lg transition-all duration-300"
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 left-8">
                <div className="bg-green-600 text-white p-3 rounded-full">
                  <Quote size={24} />
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center justify-center mb-6 mt-4">
                {[...Array(testimonial.rating)].map((_, index) => (
                  <Star
                    key={index}
                    size={20}
                    className="text-yellow-500 fill-current"
                  />
                ))}
              </div>

              {/* Content */}
              <blockquote className="text-gray-700 text-lg leading-relaxed mb-8 italic">
                "{testimonial.content}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center space-x-4">
                <motion.img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                />
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg">
                    {testimonial.name}
                  </h4>
                  <p className="text-green-600 font-medium">
                    {testimonial.position}
                  </p>
                  <p className="text-gray-500 text-sm">
                    {testimonial.school}
                  </p>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute bottom-4 right-4 opacity-10">
                <Quote size={48} className="text-green-600" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Testimonial Stats */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-2xl p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <div className="text-3xl font-bold mb-2">98%</div>
              <div className="text-lg opacity-90">Member Satisfaction</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <div className="text-3xl font-bold mb-2">1,200+</div>
              <div className="text-lg opacity-90">Cases Successfully Handled</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6, delay: 1.4 }}
            >
              <div className="text-3xl font-bold mb-2">24/7</div>
              <div className="text-lg opacity-90">Member Support</div>
            </motion.div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 1.6 }}
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Ready to Share Your Story?
          </h3>
          <p className="text-lg text-gray-600 mb-6">
            Join our community of satisfied members and experience the KUPPET difference.
          </p>
          <motion.button
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Become a Member Today
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
