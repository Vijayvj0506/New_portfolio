import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa"
import { profile } from "../data/data"

export default function Footer() {
  return (
    <footer className="mt-24 relative">

      {/* Gradient Divider */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-indigo-500 to-transparent mb-10"></div>

      <div className="max-w-6xl mx-auto px-6 py-10 text-center">

        {/* CTA */}
        <h2 className="text-2xl md:text-3xl font-bold 
                       bg-gradient-to-r from-indigo-400 to-purple-500 
                       bg-clip-text text-transparent">
          Let’s Build Something Amazing 🚀
        </h2>

        <p className="text-gray-400 mt-3 max-w-xl mx-auto">
          Open to exciting opportunities, freelance projects, and collaborations.
        </p>

        {/* Contact Button */}
        <a
          href={`mailto:${profile.email}`}
          className="inline-block mt-6 px-6 py-3 rounded-xl 
                     bg-gradient-to-r from-indigo-500 to-purple-500 
                     text-white font-semibold 
                     hover:scale-105 transition duration-300 shadow-glow"
        >
          Get In Touch
        </a>

        {/* Divider */}
        <div className="my-10 border-t border-white/10"></div>

        {/* Profile Info */}
        <h3 className="text-lg font-semibold">{profile.name}</h3>
        <p className="text-gray-400 text-sm mt-1">{profile.title}</p>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mt-6 text-xl">

          <a
            href="https://github.com/Vijayvj0506"
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-full bg-white/5 border border-white/10 
                       hover:bg-indigo-500 hover:text-white 
                       hover:shadow-glow transition duration-300"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/vijay-anandan-460244212"
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-full bg-white/5 border border-white/10 
                       hover:bg-indigo-500 hover:text-white 
                       hover:shadow-glow transition duration-300"
          >
            <FaLinkedin />
          </a>

          <a
            href={`mailto:${profile.email}`}
            className="p-3 rounded-full bg-white/5 border border-white/10 
                       hover:bg-indigo-500 hover:text-white 
                       hover:shadow-glow transition duration-300"
          >
            <FaEnvelope />
          </a>

        </div>

        {/* Contact Info */}
        <p className="text-gray-500 text-sm mt-6">
          {profile.email} • {profile.phone}
        </p>

        {/* Bottom Line */}
        <p className="text-gray-600 text-xs mt-6">
          © {new Date().getFullYear()} {profile.name}. Crafted with ❤️ using React & Tailwind
        </p>

      </div>
    </footer>
  )
}