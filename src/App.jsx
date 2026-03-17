import React, { Suspense, lazy } from 'react'
import { Helmet } from 'react-helmet'

// Lazy Imports
const Navbar = lazy(() => import('./components/Navbar'))
const Hero = lazy(() => import('./components/Hero'))
const About = lazy(() => import('./components/About'))
const Experience = lazy(() => import('./components/Experience'))
const Projects = lazy(() => import('./components/Projects'))
const Skills = lazy(() => import('./components/Skills'))
const Contact = lazy(() => import('./components/Contact'))
const Footer = lazy(() => import('./components/Footer'))

export default function App() {
  return (
    <div className="bg-white text-black dark:bg-black dark:text-white transition-colors duration-500">

      {/* SEO */}
      <Helmet>
        <title>Vijay Anandan | Full Stack Developer</title>
        <meta
          name="description"
          content="Full Stack Developer Portfolio - Vijay Anandan"
        />
      </Helmet>

      {/* Lazy Load Wrapper */}
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center text-xl">
            🚀 Loading Portfolio...
          </div>
        }
      >
        <Navbar />

        {/* Sections */}
        <main className="space-y-10">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </main>

        <Footer />
      </Suspense>
    </div>
  )
}