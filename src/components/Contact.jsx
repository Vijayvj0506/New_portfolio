import { useState } from "react"
import { motion } from "framer-motion"
import { profile } from "../data/data"
import { fadeInUp, staggerContainer } from "../utils/animations"

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const submit = (e) => {
    e.preventDefault()
    alert("🚀 Message Sent Successfully!")
  }

  return (
    <section id="contact" className="py-24 px-6">

      {/* Title */}
      <motion.h2
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        className="text-3xl md:text-4xl font-bold text-center 
                   bg-gradient-to-r from-indigo-400 to-purple-500 
                   bg-clip-text text-transparent"
      >
        Get In Touch
      </motion.h2>

      <div className="max-w-6xl mx-auto mt-16 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE - INFO */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          className="text-left"
        >
          <h3 className="text-xl font-semibold text-indigo-400">
            Let’s build something amazing 🚀
          </h3>

          <p className="text-gray-400 mt-4 leading-relaxed">
            I'm always open to discussing new projects, freelance work,
            or full-time opportunities. Feel free to reach out!
          </p>

          {/* Contact Info */}
          <div className="mt-6 space-y-3 text-gray-300">
            <p>📧 {profile.email}</p>
            <p>📍 Chennai, India</p>
          </div>

          {/* Highlight Box */}
          <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20">
            <p className="text-sm text-gray-300">
              ⚡ Usually responds within 24 hours
            </p>
          </div>
        </motion.div>

        {/* RIGHT SIDE - FORM */}
        <motion.form
          onSubmit={submit}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          className="bg-white/5 backdrop-blur-xl border border-white/10 
                     p-8 rounded-2xl shadow-soft space-y-5"
        >

          {/* Name */}
          <motion.input
            variants={fadeInUp}
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            className="w-full p-3 rounded-lg bg-black/30 border border-white/10 
                       focus:border-indigo-500 outline-none transition"
          />

          {/* Email */}
          <motion.input
            variants={fadeInUp}
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your Email"
            type="email"
            required
            className="w-full p-3 rounded-lg bg-black/30 border border-white/10 
                       focus:border-indigo-500 outline-none transition"
          />

          {/* Message */}
          <motion.textarea
            variants={fadeInUp}
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Your Message"
            rows="4"
            required
            className="w-full p-3 rounded-lg bg-black/30 border border-white/10 
                       focus:border-indigo-500 outline-none transition"
          />

          {/* Button */}
          <motion.button
            variants={fadeInUp}
            type="submit"
            className="w-full py-3 rounded-lg 
                       bg-gradient-to-r from-indigo-500 to-purple-500 
                       text-white font-semibold 
                       hover:scale-[1.02] transition duration-300"
          >
            Send Message 🚀
          </motion.button>

        </motion.form>

      </div>
    </section>
  )
}