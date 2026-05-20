import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin } from 'lucide-react';

const Contact = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, success
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText('abens2625@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('success');

    // Trigger local email client mailto link as initial quick attempt
    const mailtoUrl = `mailto:abens2625@gmail.com?subject=Contact from ${encodeURIComponent(formData.name)}&body=From: ${encodeURIComponent(formData.name)} <${encodeURIComponent(formData.email)}>%0D%0A%0D%0AMessage:%0D%0A${encodeURIComponent(formData.message)}`;
    
    // Attempt to invoke local client
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{t('contact.title')}</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/3 space-y-8"
          >
            <div className="glass p-6 rounded-2xl flex items-start space-x-4 rtl:space-x-reverse border border-gray-200 dark:border-white/10">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-500 rounded-full">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">{t('contact.email')}</h4>
                <p className="text-gray-600 dark:text-gray-400">abens2625@gmail.com</p>
              </div>
            </div>
            
            <div className="glass p-6 rounded-2xl flex items-start space-x-4 rtl:space-x-reverse border border-gray-200 dark:border-white/10">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 text-purple-500 rounded-full">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">{t('contact.location')}</h4>
                <p className="text-gray-600 dark:text-gray-400">{t('contact.country')}</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="lg:w-2/3"
          >
            <form onSubmit={handleSubmit} className="glass p-8 rounded-3xl border border-gray-200 dark:border-white/10 space-y-6 relative overflow-hidden">
              <AnimatePresence>
                {status === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="absolute inset-0 bg-white/95 dark:bg-[#0f172a]/95 backdrop-blur-md flex flex-col items-center justify-center text-center p-6 z-20"
                  >
                    <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center mb-3 shadow-lg shadow-blue-500/30">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{t('contact.success')}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 max-w-md px-2">{t('contact.success_sub')}</p>

                    <div className="w-full max-w-sm space-y-3 mb-6">
                      <button 
                        type="button"
                        onClick={handleCopy}
                        className="w-full py-3 px-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-white/50 dark:bg-black/20 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/10 transition-all font-semibold flex items-center justify-center space-x-2 rtl:space-x-reverse"
                      >
                        <span>{copied ? t('contact.copied') : t('contact.copy_email')}</span>
                        {copied ? (
                          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                        )}
                      </button>

                      <a 
                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=abens2625@gmail.com&su=Contact from ${encodeURIComponent(formData.name)}&body=From: ${encodeURIComponent(formData.name)} <${encodeURIComponent(formData.email)}>%0D%0A%0D%0AMessage:%0D%0A${encodeURIComponent(formData.message)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 px-4 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-all font-semibold flex items-center justify-center space-x-2 rtl:space-x-reverse"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                        <span>{t('contact.open_gmail')}</span>
                      </a>

                      <a 
                        href={`https://outlook.live.com/default.aspx?rru=compose&to=abens2625@gmail.com&subject=Contact from ${encodeURIComponent(formData.name)}&body=From: ${encodeURIComponent(formData.name)} <${encodeURIComponent(formData.email)}>%0D%0A%0D%0AMessage:%0D%0A${encodeURIComponent(formData.message)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 px-4 rounded-xl bg-purple-600 text-white hover:bg-purple-700 transition-all font-semibold flex items-center justify-center space-x-2 rtl:space-x-reverse"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                        <span>{t('contact.open_outlook')}</span>
                      </a>
                    </div>

                    <button 
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="text-sm font-semibold text-gray-500 hover:text-gray-800 dark:hover:text-white transition-colors"
                    >
                      {t('contact.go_back')}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('contact.name')}</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-black/20 border ${errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-700 focus:ring-blue-500'} focus:outline-none focus:ring-2 transition-all dark:text-white`} 
                  />
                  {errors.name && <span className="text-xs text-red-500 mt-1 block">{errors.name}</span>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('contact.email')}</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-black/20 border ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-700 focus:ring-blue-500'} focus:outline-none focus:ring-2 transition-all dark:text-white`} 
                  />
                  {errors.email && <span className="text-xs text-red-500 mt-1 block">{errors.email}</span>}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('contact.message')}</label>
                <textarea 
                  name="message"
                  rows="4" 
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-black/20 border ${errors.message ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-700 focus:ring-blue-500'} focus:outline-none focus:ring-2 transition-all dark:text-white`}
                ></textarea>
                {errors.message && <span className="text-xs text-red-500 mt-1 block">{errors.message}</span>}
              </div>
              <button 
                type="submit" 
                className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-1"
              >
                {t('contact.send')}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
