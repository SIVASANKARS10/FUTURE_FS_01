import React from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { Link } from 'react-scroll';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 border-t border-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="text-center md:text-left">
            <Link to="home" smooth={true} duration={500} className="cursor-pointer inline-block mb-4">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                Siva Sankar S
              </span>
            </Link>
            <p className="text-gray-400 max-w-sm">
              Full Stack Developer specializing in the MERN stack. Building beautiful, scalable, and fully responsive web experiences.
            </p>
          </div>

          <div className="flex gap-6">
            <a 
              href="https://github.com/SIVASANKARS10" 
              target="_blank" 
              rel="noreferrer" 
              className="w-10 h-10 bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full flex items-center justify-center transition-all"
            >
              <FiGithub size={20} />
            </a>
            <a 
              href="https://www.linkedin.com/in/siva-sankar-s-312356300" 
              target="_blank" 
              rel="noreferrer" 
              className="w-10 h-10 bg-gray-800 text-gray-400 hover:text-white hover:bg-blue-600 rounded-full flex items-center justify-center transition-all"
            >
              <FiLinkedin size={20} />
            </a>
            <a 
              href="mailto:sivasankar142810@gmail.com" 
              className="w-10 h-10 bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full flex items-center justify-center transition-all"
            >
              <FiMail size={20} />
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {currentYear} Siva Sankar S. All rights reserved.</p>
          <p>Built with React & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
