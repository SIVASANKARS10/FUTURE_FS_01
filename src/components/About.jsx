import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-4">
            <span className="w-12 h-1 bg-blue-500 rounded-full hidden sm:block"></span>
            About Me
          </h2>
          <p className="text-blue-400 mb-12 uppercase tracking-wider text-sm font-semibold">Get to know me</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold text-white mb-4 border-b border-gray-700 pb-2">My Journey</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              I am a passionate Full Stack Developer with a strong foundation in the MERN stack (MongoDB, Express.js, React.js, Node.js). My core interest lies in building robust, scalable, and visually appealing real-world web applications.
            </p>
            <p className="text-gray-300 leading-relaxed">
              I enjoy solving complex problems through clean, efficient code and creating intuitive user experiences. Continuously learning and adopting new technologies is what drives me forward in the ever-evolving tech landscape.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-2xl font-semibold text-white mb-4 border-b border-gray-700 pb-2">Education</h3>
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-xl hover:border-blue-500/50 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-xl font-medium text-white">B.E Computer Science and Engineering</h4>
                <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-sm font-medium rounded-full">2023–2027</span>
              </div>
              <p className="text-gray-400 font-medium mb-4">Hindusthan College of Engineering and Technology</p>
              
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-700 w-max">
                <span className="text-gray-400">Current CGPA:</span>
                <span className="text-xl font-bold text-blue-400">8.05</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
