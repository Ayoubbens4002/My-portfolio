import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const Hero = () => {
  const { t, i18n } = useTranslation();
  const [text, setText] = useState('');
  const roles = [t('hero.role1'), t('hero.role2')];
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout;
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      timeout = setTimeout(() => {
        setText(currentRole.substring(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }, 50);
    } else {
      timeout = setTimeout(() => {
        setText(currentRole.substring(0, text.length + 1));
        if (text.length === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      }, 100);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex, roles]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-blue-500/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute top-[30%] right-[10%] w-72 h-72 bg-purple-500/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-[40%] w-72 h-72 bg-pink-500/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center md:text-start flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 flex flex-col items-center md:items-start rtl:md:items-end order-2 md:order-1 mt-8 md:mt-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-xl md:text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-4">
              {t('hero.greeting')}
            </h2>
            <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-7xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4 leading-tight">
              {i18n.language === 'ar' ? (
                <>
                  أيوب <br className="hidden md:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
                    بن سعدون
                  </span>
                </>
              ) : (
                <>
                  Ayoub <br className="hidden md:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
                    Bensadoun
                  </span>
                </>
              )}
            </h1>
            <div className="h-12 mb-6">
              <span className="text-2xl md:text-3xl font-medium text-gray-700 dark:text-gray-300">
                {text}<span className="animate-pulse">|</span>
              </span>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-10 max-w-lg mx-auto md:mx-0">
              {t('hero.description')}
            </p>
            
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-300"
            >
              {t('hero.cta')}
            </motion.a>
          </motion.div>
        </div>
        
        <div className="md:w-1/2 mt-0 md:mt-0 relative order-1 md:order-2 mb-8 md:mb-0">
           <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-72 md:h-72 lg:w-96 lg:h-96 mx-auto"
           >
             <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full blur-2xl opacity-40 animate-pulse"></div>
             <div className="relative w-full h-full glass rounded-full flex items-center justify-center border-[8px] border-white/10 dark:border-white/5 overflow-hidden">
                <img src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Ayoub Bensadoun" className="w-full h-full object-cover" />
             </div>
           </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
