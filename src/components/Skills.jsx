import { motion } from "framer-motion"
import { skills } from "../data/data"
import { fadeInUp, staggerContainer } from "../utils/animations"

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 text-center">

      {/* Title */}
      <motion.h2
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent"
      >
        Skills & Technologies
      </motion.h2>

      {/* Skills Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        className="grid md:grid-cols-3 gap-8 mt-14 max-w-6xl mx-auto"
      >
        {Object.entries(skills).map(([cat, list], i) => (
          <motion.div
            key={cat}
            variants={fadeInUp}
            custom={i}
            className="group bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-soft hover:shadow-glow hover:scale-[1.03] transition duration-300"
          >

            {/* Category Title */}
            <h3 className="text-lg font-semibold text-indigo-400 mb-4">
              {cat}
            </h3>

            {/* Skill Tags */}
            <div className="flex flex-wrap justify-center gap-3">
              {list.map((s, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 text-sm rounded-full 
                             bg-gradient-to-r from-indigo-500/20 to-purple-500/20
                             border border-indigo-400/20
                             text-gray-200
                             hover:scale-110 hover:bg-indigo-500 hover:text-white
                             transition duration-300 cursor-default"
                >
                  {s}
                </span>
              ))}
            </div>

          </motion.div>
        ))}
      </motion.div>

    </section>
  )
}