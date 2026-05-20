import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const About = () => {
  const { t } = useTranslation();

  return (
    <section id="about" className="py-20 relative bg-white/50 dark:bg-black/20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="md:w-1/2 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl transform rotate-3 blur opacity-30"></div>
            <div className="glass rounded-3xl p-2 relative">
               <img 
                 src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80" 
                 alt="Workspace" 
                 className="rounded-2xl w-full h-auto object-cover"
                 loading="lazy"
               />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="md:w-1/2"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{t('about.title')}</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mb-8 rounded-full"></div>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
              {t('about.description')}
            </p>
            
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="glass p-4 rounded-xl border border-gray-200 dark:border-white/10">
                <h4 className="text-blue-500 dark:text-blue-400 font-bold text-2xl mb-1">{t('about.exp_val')}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">{t('about.exp_lbl')}</p>
              </div>
              <div className="glass p-4 rounded-xl border border-gray-200 dark:border-white/10">
                <h4 className="text-purple-500 dark:text-purple-400 font-bold text-2xl mb-1">{t('about.proj_val')}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">{t('about.proj_lbl')}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
