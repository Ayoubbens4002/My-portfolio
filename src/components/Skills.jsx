import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Code2, Smartphone, Database, Coffee, Server, Palette, Layers, PenTool } from 'lucide-react';

const Skills = () => {
  const { t } = useTranslation();

  const skills = [
    { name: 'HTML', icon: <Code2 size={24} />, color: 'from-orange-400 to-amber-500' },
    { name: 'CSS & Tailwind', icon: <Palette size={24} />, color: 'from-cyan-400 to-teal-500' },
    { name: 'JS & React', icon: <Layers size={24} />, color: 'from-blue-400 to-indigo-500' },
    { name: 'PHP & Laravel', icon: <Server size={24} />, color: 'from-red-500 to-rose-600' },
    { name: 'SQL', icon: <Database size={24} />, color: 'from-emerald-400 to-teal-600' },
    { name: 'Java & JEE', icon: <Coffee size={24} />, color: 'from-amber-600 to-orange-700' },
    { name: 'Flutter', icon: <Smartphone size={24} />, color: 'from-blue-500 to-sky-400' },
    { name: 'Kotlin', icon: <Smartphone size={24} />, color: 'from-purple-500 to-indigo-600' },
    { name: 'UI / UX', icon: <PenTool size={24} />, color: 'from-pink-500 to-rose-500' }
  ];

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{t('skills.title')}</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -5, scale: 1.05 }}
              className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center group cursor-pointer border border-gray-200 dark:border-white/10"
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${skill.color} p-0.5 mb-4`}>
                <div className="w-full h-full bg-white dark:bg-gray-900 rounded-full flex items-center justify-center text-gray-800 dark:text-white group-hover:bg-transparent group-hover:text-white transition-all duration-300">
                  {skill.icon}
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">{skill.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
