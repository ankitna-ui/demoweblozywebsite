import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { useState, FormEvent, useEffect } from 'react';
import { firebaseService, ContactInfo } from '../services/firebaseService';

export default function Contact() {
  const [formState, setFormState] = useState('idle');
  const [contact, setContact] = useState<ContactInfo | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  useEffect(() => {
    firebaseService.getContactInfo().then(setContact);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    
    const whatsappMessage = `Hello! %0A%0AMy Name: ${formData.name}%0AEmail: ${formData.email}%0ASubject: ${formData.subject}%0AMessage: ${formData.message}`;
    const whatsappUrl = `https://wa.me/${(contact?.phone || '919667896604').replace(/[^0-9]/g, '')}?text=${whatsappMessage}`;
    
    setTimeout(() => {
      setFormState('success');
      window.open(whatsappUrl, '_blank');
    }, 1000);
  };

  return (
    <div className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full bg-brand/10 text-brand text-xs font-bold uppercase tracking-widest mb-4 border border-brand/20"
          >
            Get in Touch
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-text mb-6 tracking-tighter"
          >
            Let's <span className="text-brand">Automate</span> <br /> Your Growth
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-text-muted max-w-2xl mx-auto font-medium"
          >
            Ready to streamline your operations? Our team of automation experts is here to help you scale.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-12"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { icon: <Mail className="text-brand" />, label: "Email Us", value: contact?.email || "info@weblozy.com", href: `mailto:${contact?.email || "info@weblozy.com"}` },
                { icon: <Phone className="text-brand" />, label: "Call Us", value: contact?.phone || "+91 9667896604", href: `tel:${contact?.phone || "+919667896604"}` },
                { icon: <MessageSquare className="text-brand" />, label: "WhatsApp", value: "Chat with us", href: `https://wa.me/${(contact?.phone || '919667896604').replace(/[^0-9]/g, '')}` },
                { icon: <MapPin className="text-brand" />, label: "Visit Us", value: contact?.address?.split(',')[0] || "Greater Noida, India", href: contact?.mapUrl || "#" }
              ].map((item, idx) => (
                <motion.a
                  key={idx}
                  href={item.href}
                  target={item.label === "Email Us" || item.label === "Call Us" ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  whileHover={{ y: -5 }}
                  className="glass p-8 rounded-[2rem] border border-border/50 hover:border-brand/50 transition-all group"
                >
                  <div className="w-14 h-14 bg-brand/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand group-hover:text-white transition-all duration-500">
                    {item.icon}
                  </div>
                  <div className="text-xs font-black uppercase tracking-widest text-text-muted mb-2">{item.label}</div>
                  <div className="text-lg font-bold text-text group-hover:text-brand transition-colors">{item.value}</div>
                </motion.a>
              ))}
            </div>

            <div className="glass p-8 rounded-[3rem] border border-border/50 overflow-hidden h-80 relative">
              <iframe
                title="Office Location"
                src={contact?.mapUrl || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.123456789012!2d77.4!3d28.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzAwLjAiTiA3N8KwMjQnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890123"}
                className="absolute inset-0 w-full h-full grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="glass p-10 md:p-16 rounded-[4rem] border border-border/50 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand/5 blur-[80px] rounded-full -mr-32 -mt-32" />
            
            {formState === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20 relative z-10">
                <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mb-8">
                  <Send size={40} />
                </div>
                <h2 className="text-3xl font-bold text-text mb-4">Message Sent!</h2>
                <p className="text-text-muted mb-8 font-medium">
                  Thank you for reaching out. One of our experts will contact you shortly.
                </p>
                <button
                  onClick={() => setFormState('idle')}
                  className="text-brand font-bold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-text-muted uppercase tracking-widest ml-2">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-bg-alt border border-border rounded-2xl px-6 py-5 focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all font-medium"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-text-muted uppercase tracking-widest ml-2">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-bg-alt border border-border rounded-2xl px-6 py-5 focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all font-medium"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-text-muted uppercase tracking-widest ml-2">Subject</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-bg-alt border border-border rounded-2xl px-6 py-5 focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all font-medium appearance-none"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Workflow Automation">Workflow Automation</option>
                    <option value="AI Integration">AI Integration</option>
                    <option value="Custom Solution">Custom Solution</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-text-muted uppercase tracking-widest ml-2">Your Message</label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-bg-alt border border-border rounded-2xl px-6 py-5 focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all font-medium resize-none"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={formState === 'submitting'}
                  className="w-full bg-brand text-white py-6 rounded-3xl font-black text-xl hover:bg-brand-hover transition-all shadow-2xl shadow-brand/30 flex items-center justify-center space-x-3 group disabled:opacity-50"
                >
                  {formState === 'submitting' ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
