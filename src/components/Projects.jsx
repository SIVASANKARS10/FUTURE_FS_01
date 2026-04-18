import React from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

const Projects = () => {
  const projects = [
    {
      title: 'GPS Tracking System for Ambulance',
      description: 'Real-time ambulance tracking system with live location updates to improve response times during emergencies.',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Google Maps API'],
      github: 'https://github.com/SIVASANKARS10/GPS-Tracking-System-for-Ambulance',
      live: '#',
    },
    {
      title: 'Daily News',
      description: 'Full-stack event and ticket booking system with QR-based ticketing. Provides seamless browsing and purchasing experience.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB'],
      github: 'https://github.com/SIVASANKARS10/Daily-News-main',
      live: '#',
    },
    {
      title: 'Event Booking System',
      description: 'Web-based system for browsing and booking events with secure QR code verification for attendees at the venue.',
      tech: ['MERN Stack', 'QR Code SDK'],
      github: 'https://github.com/SIVASANKARS10/Event-booking',
      live: '#',
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-4">
            <span className="w-12 h-1 bg-blue-500 rounded-full hidden sm:block"></span>
            Projects
          </h2>
          <p className="text-blue-400 mb-12 uppercase tracking-wider text-sm font-semibold">Some of my recent work</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group flex flex-col"
            >
              <div className="h-48 bg-gray-700 relative overflow-hidden flex items-center justify-center p-6">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 z-0"></div>
                <h3 className="text-2xl font-bold text-white text-center z-10 opacity-50 group-hover:opacity-100 transition-opacity">
                  {project.title}
                </h3>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-gray-400 mb-4 flex-1 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className="text-xs font-mono text-blue-400 px-2 py-1 bg-blue-500/10 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 mt-auto">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    <FiGithub size={18} /> View Code
                  </a>
                  {project.live !== '#' && (
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      <FiExternalLink size={18} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
