import React from 'react';
import { motion } from 'framer-motion';
import { FiAward } from 'react-icons/fi';

const Certifications = () => {
  const certs = [
    { name: 'NPTEL Cloud Computing (Elite)' },
    { name: 'NPTEL Cyber Security & Privacy' },
    { name: 'Deloitte Technology Job Simulation' },
    { name: 'Deloitte Cyber Job Simulation' },
  ];

  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center justify-center gap-4">
            <span className="w-12 h-1 bg-blue-500 rounded-full hidden sm:block"></span>
            Certifications
            <span className="w-12 h-1 bg-blue-500 rounded-full hidden sm:block"></span>
          </h2>
          <p className="text-blue-400 uppercase tracking-wider text-sm font-semibold">Continuous Learning</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certs.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-800 rounded-xl p-6 border border-gray-700 flex flex-col items-center text-center hover:bg-gray-700/50 transition-colors shadow-sm cursor-default"
            >
              <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center mb-4">
                <FiAward className="text-blue-400 text-2xl" />
              </div>
              <h3 className="text-white font-medium">{cert.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
