import React from 'react';
import { useTranslation } from 'react-i18next';

const Github = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path></svg>;
const Linkedin = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;
const Instagram = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-100 dark:bg-black/40 py-12 border-t border-gray-200 dark:border-white/5">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-6 md:mb-0 text-center md:text-left rtl:md:text-right">
          <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 mb-2">
            {t('name')}.
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            © {new Date().getFullYear()} {t('name')}.
          </p>
        </div>
        
        <div className="flex space-x-4 rtl:space-x-reverse">
          <a 
            href="https://github.com/Ayoubbens4002" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-3 glass rounded-full text-gray-700 dark:text-gray-300 hover:text-blue-500 hover:bg-white dark:hover:bg-gray-800 transition-all"
            title="GitHub"
          >
            <Github />
          </a>
          <a 
            href="https://www.linkedin.com/in/ayoub-bensadoun-82084a351/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-3 glass rounded-full text-gray-700 dark:text-gray-300 hover:text-blue-500 hover:bg-white dark:hover:bg-gray-800 transition-all"
            title="LinkedIn"
          >
            <Linkedin />
          </a>
          <a 
            href="https://www.instagram.com/ayoub_bens_22/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-3 glass rounded-full text-gray-700 dark:text-gray-300 hover:text-blue-500 hover:bg-white dark:hover:bg-gray-800 transition-all"
            title="Instagram"
          >
            <Instagram />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
