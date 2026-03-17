import { useState, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeContext } from "../context/ThemeContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { toggleTheme, theme } = useContext(ThemeContext);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <div className="fixed top-4 w-full z-50 flex justify-center px-4">
      
      {/* Glass Navbar */}
      <nav className="w-full max-w-6xl rounded-2xl 
                      backdrop-blur-xl bg-white/10 dark:bg-black/40 
                      border border-white/10 shadow-lg px-6 py-3 flex justify-between items-center">

        {/* Logo */}
        <h1 className="font-bold text-lg 
                       bg-gradient-to-r from-indigo-400 to-purple-500 
                       bg-clip-text text-transparent cursor-pointer">
          VA
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">

          {navLinks.map((link, i) => (
            <a
              key={i}
              href={link.href}
              className="relative text-sm font-medium text-gray-800 dark:text-gray-200 group"
            >
              {link.name}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] 
                               bg-gradient-to-r from-indigo-400 to-purple-500 
                               transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="ml-4 w-10 h-10 flex items-center justify-center 
                       rounded-full bg-white/10 border border-white/10 
                       hover:scale-110 transition"
          >
            {theme === "dark" ? "☀" : "🌙"}
          </button>

          {/* Hire Me CTA */}
          <a
            href="#contact"
            className="ml-2 px-5 py-2 rounded-xl 
                       bg-gradient-to-r from-indigo-500 to-purple-500 
                       text-white text-sm font-medium 
                       hover:scale-105 transition shadow-glow"
          >
            Hire Me 🚀
          </a>

        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl text-gray-800 dark:text-gray-200"
        >
          {open ? "✖" : "☰"}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 w-[90%] max-w-md 
                       backdrop-blur-xl bg-white/10 dark:bg-black/50 
                       border border-white/10 rounded-2xl p-6 
                       flex flex-col items-center gap-6 mx-auto"
          >
            {navLinks.map((link, i) => (
              <a
                key={i}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-lg font-medium text-gray-800 dark:text-gray-200 hover:text-indigo-400 transition"
              >
                {link.name}
              </a>
            ))}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="px-6 py-2 rounded-xl 
                         bg-gradient-to-r from-indigo-500 to-purple-500 
                         text-white w-full"
            >
              {theme === "dark" ? "☀ Light Mode" : "🌙 Dark Mode"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}