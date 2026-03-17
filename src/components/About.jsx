import { motion } from "framer-motion"
import { profile } from "../data/data"
import { fadeInUp, staggerContainer } from "../utils/animations"

export default function About() {
  const stats = [
    { label: 'Experience', value: '3+ Years' },
    { label: 'Projects', value: '5+ Completed' },
    { label: 'Performance Boost', value: '30% Faster Apps' }
  ]

  return (
    <section id="about" className="py-24 px-6">

      {/* Title */}
      <motion.h2
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        className="text-3xl md:text-4xl font-bold text-center 
                   bg-gradient-to-r from-indigo-400 to-purple-500 
                   bg-clip-text text-transparent"
      >
        About Me
      </motion.h2>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto mt-16 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side (Text) */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
        >
          <p className="text-gray-400 leading-relaxed text-lg">
            I'm <span className="text-indigo-400 font-semibold">{profile.name}</span>, 
            a passionate Full-Stack Developer with over <span className="text-indigo-400">3+ years</span> 
            of experience building scalable web applications and real-time systems.
          </p>

          <p className="text-gray-400 mt-4 leading-relaxed">
            I specialize in <span className="text-indigo-400">Python, Django, Flask, and React</span>, 
            focusing on performance optimization, clean architecture, and automation.
          </p>

          <p className="text-gray-400 mt-4 leading-relaxed">
            I’ve successfully improved application performance by 
            <span className="text-indigo-400"> 30%</span> and reduced manual processes by 
            <span className="text-indigo-400"> 40%</span>.
          </p>

          {/* Highlight Box */}
          <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20">
            <p className="text-sm text-gray-300">
              🚀 Passionate about building scalable systems, optimizing performance, 
              and delivering real-world impactful solutions.
            </p>
          </div>
        </motion.div>

        {/* Right Side (Stats Cards) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          className="grid gap-6"
        >
          {stats.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              custom={i}
              className="group bg-white/5 backdrop-blur-xl border border-white/10 
                         p-6 rounded-2xl shadow-soft 
                         hover:shadow-glow hover:scale-[1.03] 
                         transition duration-300"
            >
              <h3 className="text-2xl font-bold text-indigo-400">
                {item.value}
              </h3>
              <p className="text-gray-400 mt-2">{item.label}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}