import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Github, Twitter, Linkedin, Mail, Phone, MapPin, MessageSquare, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { firebaseService, GlobalSettings, ContactInfo } from '../services/firebaseService';

export default function Footer() {
  const [settings, setSettings] = useState<GlobalSettings | null>(null);
  const [contact, setContact] = useState<ContactInfo | null>(null);

  useEffect(() => {
    Promise.all([
      firebaseService.getGlobalSettings(),
      firebaseService.getContactInfo()
    ]).then(([gs, ci]) => {
      setSettings(gs);
      setContact(ci);
    });
  }, []);

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <footer className="bg-bg relative overflow-hidden pt-24 pb-12 border-t border-border/50">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20"
        >
          <motion.div variants={itemVariants} className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-3 mb-8 group">
              <div className="w-10 h-10 bg-brand/10 rounded-xl flex items-center justify-center p-1.5 border border-brand/20 group-hover:border-brand/50 transition-colors">
                <img 
                  src={settings?.logo || "https://lh3.googleusercontent.com/d/1A1zuz18oeAo0RqmYinMwNZYAXmRFPZFM"} 
                  alt={`${settings?.companyName || 'Weblozy'} Logo`} 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-2xl font-bold tracking-tighter text-text">{settings?.companyName || 'Weblozy'}</span>
            </Link>
            <p className="text-text-muted text-lg leading-relaxed mb-8 font-medium">
              {settings?.footer?.description || 'Empowering businesses through intelligent automation. We streamline your workflows so you can focus on growth.'}
            </p>
            <div className="flex space-x-4">
              {[
                { icon: <Twitter size={20} />, href: "#" },
                { icon: <Linkedin size={20} />, href: "#" },
                { icon: <Github size={20} />, href: "#" },
                { icon: <MessageSquare size={20} />, href: `https://wa.me/${(contact?.phone || '919667896604').replace(/[^0-9]/g, '')}` }
              ].map((social, idx) => (
                <a 
                  key={idx}
                  href={social.href}
                  className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-text-muted hover:bg-brand hover:text-white transition-all duration-300 border border-border/50"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h3 className="text-text font-bold text-lg mb-8">Company</h3>
            <ul className="space-y-4 text-text-muted font-medium">
              <li><Link to="/" className="hover:text-brand transition-colors">About Us</Link></li>
              <li><Link to="/case-studies" className="hover:text-brand transition-colors">Case Studies</Link></li>
              <li><Link to="/demo" className="hover:text-brand transition-colors">Demos</Link></li>
              <li><Link to="/contact" className="hover:text-brand transition-colors">Contact</Link></li>
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="text-text font-bold text-lg mb-8">Contact</h3>
            <div className="space-y-6">
              <a href={`mailto:${contact?.email || 'info@weblozy.com'}`} className="flex items-center space-x-4 text-text-muted hover:text-brand transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-bg-alt flex items-center justify-center border border-border group-hover:bg-brand/10 transition-colors">
                  <Mail size={18} />
                </div>
                <span className="font-medium">{contact?.email || 'info@weblozy.com'}</span>
              </a>
              <a href={`tel:${contact?.phone || '+919667896604'}`} className="flex items-center space-x-4 text-text-muted hover:text-brand transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-bg-alt flex items-center justify-center border border-border group-hover:bg-brand/10 transition-colors">
                  <Phone size={18} />
                </div>
                <span className="font-medium">{contact?.phone || '+91 9667896604'}</span>
              </a>
              <div className="flex items-start space-x-4 text-text-muted group">
                <div className="w-10 h-10 rounded-xl bg-bg-alt flex items-center justify-center border border-border flex-shrink-0">
                  <MapPin size={18} />
                </div>
                <span className="font-medium leading-relaxed">{contact?.address || 'Gaur City, Greater Noida 201301, World Smart City'}</span>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="text-text font-bold text-lg mb-8">Newsletter</h3>
            <p className="text-text-muted mb-6 font-medium">Get the latest automation insights delivered to your inbox.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="w-full bg-bg-alt border border-border rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all font-medium"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-brand text-white px-4 rounded-xl hover:bg-brand-hover transition-colors">
                <ArrowRight size={20} />
              </button>
            </div>
          </motion.div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-border/50 pt-12 flex flex-col md:flex-row justify-between items-center text-sm text-text-muted font-medium"
        >
          <p>{settings?.footer?.copyright || `© ${new Date().getFullYear()} ${settings?.companyName || 'Weblozy'}. All rights reserved.`}</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <a href="#" className="hover:text-brand transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand transition-colors">Cookie Policy</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
