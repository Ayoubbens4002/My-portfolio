import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Monitor, Smartphone, Globe, Code } from 'lucide-react';

const Services = () => {
  const { t } = useTranslation();

  const services = [
    { icon: <Globe size={32} />, title: t('services.service1.title'), desc: t('services.service1.desc') },
    { icon: <Smartphone size={32} />, title: t('services.service2.title'), desc: t('services.service2.desc') },
    { icon: <Code size={32} />, title: t('services.service3.title'), desc: t('services.service3.desc') },
    { icon: <Monitor size={32} />, title: t('services.service4.title'), desc: t('services.service4.desc') }
  ];

  return (
    <section id="services" className="py-20 relative bg-white/50 dark:bg-black/20">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{t('services.title')}</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-2xl border border-gray-200 dark:border-white/10 group"
            >
              <div className="text-blue-500 mb-6 transform group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
