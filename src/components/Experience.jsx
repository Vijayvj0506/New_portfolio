import { motion } from "framer-motion"
import { experiences } from "../data/data"
import { fadeInUp, staggerContainer } from "../utils/animations"

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 relative">

      {/* Title */}
      <motion.h2
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        className="text-4xl font-bold text-center 
                   bg-gradient-to-r from-indigo-400 to-purple-500 
                   bg-clip-text text-transparent"
      >
        Experience
      </motion.h2>

      {/* Timeline */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        className="relative mt-20 max-w-5xl mx-auto"
      >

        {/* Animated Vertical Line */}
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[3px] h-full 
                        bg-gradient-to-b from-indigo-500 via-purple-500 to-transparent 
                        opacity-70 blur-[1px]">
        </div>

        {experiences.map((exp, i) => {
          const isLeft = i % 2 === 0

          return (
            <motion.div
              key={i}
              variants={fadeInUp}
              custom={i}
              className={`relative flex items-center mb-16 
                ${isLeft ? "justify-start" : "justify-end"}`}
            >

              {/* Card */}
              <div
                className={`w-full md:w-[45%] group relative`}
              >

                {/* Glow Border */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r 
                                from-indigo-500 to-purple-500 opacity-0 
                                group-hover:opacity-100 blur-xl transition duration-500">
                </div>

                <div className="relative bg-white/5 backdrop-blur-xl 
                                border border-white/10 p-6 rounded-2xl 
                                transition duration-500 
                                group-hover:-translate-y-2 group-hover:shadow-glow">

                  {/* Role */}
                  <h3 className="text-lg md:text-xl font-semibold text-indigo-400">
                    {exp.role}
                  </h3>

                  {/* Company */}
                  <p className="text-sm text-gray-400 mt-1">
                    {exp.company} • {exp.duration}
                  </p>

                  {/* Points */}
                  <ul className="mt-4 space-y-2 text-gray-300">
                    {exp.points.map((p, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-indigo-400">▹</span>
                        {p}
                      </li>
                    ))}
                  </ul>

                  {/* Bottom Glow Overlay */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 
                                  transition duration-500 
                                  bg-gradient-to-tr from-indigo-500/10 via-transparent to-purple-500/10 
                                  pointer-events-none">
                  </div>

                </div>
              </div>

              {/* Timeline Dot */}
              <div className="absolute left-1/2 -translate-x-1/2 w-5 h-5 
                              bg-indigo-500 rounded-full shadow-glow border-4 border-black">
              </div>

            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}