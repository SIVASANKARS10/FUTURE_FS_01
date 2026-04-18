import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center md:text-left"
        >
          <h2 className="text-blue-400 font-semibold tracking-wide uppercase mb-3 px-1">Hello, I am</h2>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
            Siva Sankar S
          </h1>
          <h3 className="text-2xl md:text-3xl font-medium text-gray-400 mb-6">
            Full Stack Developer <span className="text-blue-500">(MERN Stack)</span>
          </h3>
          
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto md:mx-0 leading-relaxed">
            Seeking an entry-level position in a reputed organization where I can apply my skills in web development and software engineering, contribute through my project experience, and continuously learn and adapt to new technologies.
          </p>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start mb-10">
            <Link 
              to="projects" 
              smooth={true} 
              duration={500} 
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors cursor-pointer shadow-lg shadow-blue-500/30"
            >
              View Projects
            </Link>
            <Link 
              to="contact" 
              smooth={true} 
              duration={500} 
              className="px-8 py-3 bg-transparent border border-blue-500 text-blue-400 hover:bg-blue-500/10 rounded-lg font-medium transition-colors cursor-pointer"
            >
              Contact Me
            </Link>
          </div>

          <div className="flex gap-6 justify-center md:justify-start">
            <a href="https://github.com/SIVASANKARS10" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
              <FiGithub size={24} />
            </a>
            <a href="https://www.linkedin.com/in/siva-sankar-s-312356300" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
              <FiLinkedin size={24} />
            </a>
            <a href="mailto:sivasankar142810@gmail.com" className="text-gray-400 hover:text-white transition-colors">
              <FiMail size={24} />
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 flex justify-center md:justify-end"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-2 bg-gradient-to-br from-blue-500 to-purple-600">
            <div className="w-full h-full bg-gray-800 rounded-full overflow-hidden flex items-center justify-center relative shadow-2xl">
              <img 
                src="/profile.jpg" 
                alt="Siva Sankar S" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
