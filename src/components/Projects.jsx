import { useState } from "react"
import { motion } from "framer-motion"
import { projects } from "../data/data"
import { fadeInUp, staggerContainer } from "../utils/animations"

const filters = ["All", "React", "Django", "Full"]

export default function Projects() {
  const [filter, setFilter] = useState("All")

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => p.type === filter)

  return (
    <section
      id="projects"
      className="py-24 px-6 text-center bg-lightBg dark:bg-darkBg transition"
    >
      {/* Title */}
      <motion.h2
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent"
      >
        My Projects
      </motion.h2>

      <p className="text-gray-400 mt-3">
        A showcase of my work, creativity, and problem-solving skills
      </p>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 justify-center mt-10">
        {filters.map((btn) => (
          <button
            key={btn}
            onClick={() => setFilter(btn)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300
              ${
                filter === btn
                  ? "bg-gradient-main text-white shadow-glow scale-105"
                  : "bg-white/10 dark:bg-white/5 border border-white/10 hover:scale-105"
              }`}
          >
            {btn}
          </button>
        ))}
      </div>

      {/* Cards */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        className="grid md:grid-cols-3 gap-10 mt-16 max-w-6xl mx-auto"
      >
        {filtered.map((p, i) => (
          <motion.div
            key={i}
            variants={fadeInUp}
            custom={i}
            className="relative group rounded-2xl overflow-hidden"
          >

            {/* Gradient Border */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-main opacity-0 group-hover:opacity-100 transition duration-500 blur-xl"></div>

            {/* Card */}
            <div className="relative bg-cardDark backdrop-blur-xl border border-white/10 
                            p-6 rounded-2xl text-left 
                            transition duration-500
                            group-hover:-translate-y-2 group-hover:shadow-glow"
            >

              {/* Title */}
              <h3 className="text-xl font-semibold text-primary">
                {p.name}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                {p.desc}
              </p>

              {/* Tech */}
              <div className="flex flex-wrap gap-2 mt-4">
                {p.tech?.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-3 py-1 rounded-full 
                               bg-white/10 border border-white/10
                               group-hover:bg-indigo-500/20 transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Bottom Section (Hidden → Reveal) */}
              <div className="mt-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition duration-500">

                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    className="inline-block text-sm px-5 py-2 rounded-lg 
                               bg-gradient-main text-white 
                               hover:scale-105 transition"
                  >
                    View Project 🚀
                  </a>
                )}

              </div>

              {/* Spotlight Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 
                              bg-gradient-to-tr from-indigo-500/10 via-transparent to-purple-500/10 pointer-events-none">
              </div>

            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}