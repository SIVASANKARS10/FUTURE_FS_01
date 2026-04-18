import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiLayout, FiDatabase, FiServer, FiTool, FiBook } from 'react-icons/fi';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming',
      icon: <FiCode className="text-blue-400 text-3xl mb-4" />,
      skills: ['Java', 'Python'],
    },
    {
      title: 'Frontend',
      icon: <FiLayout className="text-blue-400 text-3xl mb-4" />,
      skills: ['HTML', 'CSS', 'JavaScript', 'React.js'],
    },
    {
      title: 'Backend',
      icon: <FiServer className="text-blue-400 text-3xl mb-4" />,
      skills: ['Node.js'],
    },
    {
      title: 'Database',
      icon: <FiDatabase className="text-blue-400 text-3xl mb-4" />,
      skills: ['MongoDB', 'SQL'],
    },
    {
      title: 'Tools',
      icon: <FiTool className="text-blue-400 text-3xl mb-4" />,
      skills: ['Git', 'VS Code', 'Canva'],
    },
    {
      title: 'Concepts',
      icon: <FiBook className="text-blue-400 text-3xl mb-4" />,
      skills: ['Data Structures', 'OOP'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-4">
            <span className="w-12 h-1 bg-blue-500 rounded-full hidden sm:block"></span>
            Skills
          </h2>
          <p className="text-blue-400 mb-12 uppercase tracking-wider text-sm font-semibold">My Technical Arsenal</p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-blue-500/50 transition-colors shadow-lg group"
            >
              <div className="flex flex-col items-center text-center">
                <div className="group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{category.title}</h3>
                <div className="flex flex-wrap justify-center gap-2">
                  {category.skills.map((skill, idx) => (
                    <span 
                      key={idx} 
                      className="px-3 py-1 bg-gray-700 text-gray-300 text-sm rounded-md border border-gray-600 font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
