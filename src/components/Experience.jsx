import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase } from 'react-icons/fi';

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-4">
            <span className="w-12 h-1 bg-blue-500 rounded-full hidden sm:block"></span>
            Experience & Services
          </h2>
          <p className="text-blue-400 mb-12 uppercase tracking-wider text-sm font-semibold">Where I've worked & What I offer</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Experience Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold text-white mb-8 border-b border-gray-700 pb-2">Work Experience</h3>
            
            <div className="relative border-l border-gray-700 ml-3 md:ml-4">
              <div className="mb-10 ml-8 relative">
                <div className="absolute -left-[41px] top-1 h-10 w-10 rounded-full bg-gray-800 border-2 border-blue-500 flex items-center justify-center">
                  <FiBriefcase className="text-blue-400" />
                </div>
                <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-blue-500/30 transition-colors shadow-lg relative">
                  {/* Small arrow pointing to the timeline dot */}
                  <div className="absolute top-4 -left-3 w-3 h-3 bg-gray-800 border-l border-b border-gray-700 transform rotate-45"></div>
                  
                  <h4 className="text-xl font-bold text-white mb-1">Full Stack Development Intern</h4>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 text-gray-400">
                    <span className="font-medium text-blue-400">Career Ladder</span>
                    <span className="text-sm">April 2025</span>
                  </div>
                  <p className="text-gray-300 leading-relaxed text-sm">
                    Worked on MERN stack applications, designing and implementing REST APIs, and handling robust database management to ensure scalable application performance.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold text-white mb-8 border-b border-gray-700 pb-2">Services I Offer</h3>
            
            <div className="space-y-4">
              {[
                { title: 'Full Stack Web Development', desc: 'End-to-end web applications built from the ground up using MongoDB, Express, React, and Node.js.' },
                { title: 'Web Application Development', desc: 'Scalable and performant applications tailored to specific business needs.' },
                { title: 'Frontend UI Development', desc: 'Engaging, responsive, and highly interactive user interfaces using modern React ecosystems.' }
              ].map((service, index) => (
                <div key={index} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 hover:bg-gray-800 transition-colors">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                    <h4 className="text-lg font-bold text-white">{service.title}</h4>
                  </div>
                  <p className="text-gray-400 text-sm ml-6">{service.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
