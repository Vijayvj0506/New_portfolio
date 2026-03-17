import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import { profile } from "../data/data";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center text-center px-4 
                 bg-gradient-to-br from-indigo-900 via-gray-900 to-black 
                 dark:from-gray-900 dark:via-black dark:to-gray-800 overflow-hidden"
    >

      {/* 🔥 Background Glow Blobs */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-indigo-500 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-purple-500 rounded-full blur-3xl opacity-20"></div>

      {/* 🔥 Content */}
      <div className="relative z-10">

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-extrabold 
                     bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 
                     bg-clip-text text-transparent"
        >
          {profile.name}
        </motion.h1>

        {/* Typing Role */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
        >
          <TypeAnimation
            sequence={[
              "Full-Stack Developer 🚀", 2000,
              "Django Expert ⚡", 2000,
              "React Specialist 💻", 2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="block text-lg md:text-2xl text-indigo-300 mt-4 font-medium"
          />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
          className="text-gray-400 mt-6 max-w-2xl mx-auto leading-relaxed"
        >
          {profile.tagline}
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
          className="flex flex-wrap justify-center gap-4 mt-8"
        >

          {/* Hire Me */}
          <a
            href="#contact"
            className="px-6 py-3 rounded-xl 
                       bg-gradient-to-r from-indigo-500 to-purple-500 
                       text-white font-semibold 
                       hover:scale-105 transition shadow-glow"
          >
            Hire Me 🚀
          </a>

          {/* Resume */}
          <a
            href="/resume.pdf"
            target="_blank"
            className="px-6 py-3 rounded-xl 
                       border border-white/20 
                       backdrop-blur-md bg-white/5 
                       text-white 
                       hover:bg-white/10 transition"
          >
            View Resume 📄
          </a>

        </motion.div>

        {/* Social Proof */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
          className="text-gray-500 text-sm mt-6"
        >
          3+ Years Experience • Full-Stack Developer • Open to Work
        </motion.p>

      </div>
    </section>
  );
}