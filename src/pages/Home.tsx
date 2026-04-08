import { motion } from 'motion/react';
import { ArrowRight, Zap, Shield, BarChart3, Users, Globe, Rocket, Settings, Database, Cpu, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import AutomationVisual from '../components/AutomationVisual';
import LiveFeed from '../components/LiveFeed';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          {/* Background Video with low opacity and blur */}
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="absolute inset-0 w-full h-full object-cover scale-105"
            style={{ opacity: 0.5 }}
          >
            <source src="/videos/background-video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          
          {/* Overlays for depth */}
          <div className="absolute inset-0 bg-gradient-to-b from-bg via-transparent to-bg" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg via-transparent to-bg opacity-50" />
          
          <AutomationVisual />
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 bg-brand/10 text-brand px-4 py-1.5 rounded-full text-sm font-bold mb-8 border border-brand/20 backdrop-blur-sm"
          >
            <Zap size={14} className="animate-pulse" />
            <span>AI-Powered Workflow Engine 2.0</span>
          </motion.div>
          
          <div className="relative mb-8">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-6xl md:text-8xl font-extrabold tracking-tighter text-text leading-[1.1]"
            >
              We <span className="text-brand relative inline-block">
                Automate
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1, delay: 1 }}
                  className="absolute bottom-2 left-0 h-3 bg-brand/20 -z-10"
                />
              </span> <br className="hidden md:block" />
              Business <span className="text-accent animate-pulse-soft">Intelligence</span>
            </motion.h1>
          </div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-text-muted max-w-3xl mx-auto mb-12 leading-relaxed font-medium"
          >
            Weblozy transforms complex manual operations into intelligent, autonomous digital workflows. 
            Scale your business with the power of enterprise-grade AI automation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10"
          >
            <Link
              to="/contact"
              className="w-full sm:w-auto bg-brand text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-brand-hover transition-all shadow-2xl shadow-brand/30 flex items-center justify-center space-x-3 group relative overflow-hidden"
            >
              <span className="relative z-10">Start Automating</span>
              <ArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            </Link>
            <Link
              to="/demo"
              className="w-full sm:w-auto glass text-text px-10 py-5 rounded-2xl font-bold text-lg hover:bg-bg-alt transition-all flex items-center justify-center border border-border/50"
            >
              Watch Demo
            </Link>
          </motion.div>

          {/* Floating UI Elements */}
          <div className="hidden lg:block">
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-20 -left-20 glass p-4 rounded-2xl shadow-2xl border border-border/50 w-48"
            >
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center text-emerald-500">
                  <Activity size={16} />
                </div>
                <div className="text-xs font-bold">Efficiency</div>
              </div>
              <div className="text-2xl font-bold text-emerald-500">+84%</div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-36 -right-16 glass p-4 rounded-2xl shadow-2xl border border-border/50 w-56"
            >
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-8 h-8 bg-brand/20 rounded-lg flex items-center justify-center text-brand">
                  <Cpu size={16} />
                </div>
                <div className="text-xs font-bold">AI Processing</div>
              </div>
              <div className="w-full h-2 bg-bg rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '75%' }}
                  transition={{ duration: 2, delay: 1.5 }}
                  className="h-full bg-brand"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 rounded-full bg-brand/10 text-brand text-xs font-bold uppercase tracking-widest mb-4 border border-brand/20"
            >
              Capabilities
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold text-text mb-6"
            >
              Engineered for <span className="text-brand">Performance</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl text-text-muted max-w-2xl mx-auto font-medium"
            >
              Our automation stack is built for modern enterprises that demand speed, security, and absolute reliability.
            </motion.p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: <Rocket className="text-brand" />,
                title: "Rapid Deployment",
                desc: "Get your custom automation workflows live in weeks, not months. We prioritize speed without compromising quality."
              },
              {
                icon: <Shield className="text-brand" />,
                title: "Enterprise Security",
                desc: "Bank-grade encryption and compliance built into every solution. Your data remains yours, always protected."
              },
              {
                icon: <BarChart3 className="text-brand" />,
                title: "Real-time Analytics",
                desc: "Monitor every automated process with detailed performance dashboards and AI-driven insights."
              },
              {
                icon: <Users className="text-brand" />,
                title: "Team Collaboration",
                desc: "Seamlessly integrate automation into your existing team structures with intuitive human-in-the-loop controls."
              },
              {
                icon: <Globe className="text-brand" />,
                title: "Global Scale",
                desc: "Infrastructure designed to handle millions of operations worldwide with 99.99% uptime guaranteed."
              },
              {
                icon: <Zap className="text-brand" />,
                title: "AI Integration",
                desc: "Leverage the latest LLMs and neural networks to handle complex decision-making and cognitive tasks."
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className="glass p-10 rounded-[2.5rem] border border-border/50 hover:border-brand/50 transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 rounded-full -mr-16 -mt-16 group-hover:bg-brand/10 transition-colors" />
                <div className="w-16 h-16 bg-brand/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand group-hover:text-white transition-all duration-500 shadow-lg shadow-brand/5">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-text mb-4">{feature.title}</h3>
                <p className="text-text-muted leading-relaxed font-medium">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 bg-bg-alt/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-widest mb-4 border border-accent/20"
            >
              Methodology
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-bold text-text mb-6">How We <span className="text-accent">Automate</span></h2>
            <p className="text-xl text-text-muted max-w-2xl mx-auto font-medium">
              Our proven 4-step framework for turning manual chaos into automated excellence.
            </p>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              {[
                {
                  icon: <Database className="text-accent" />,
                  title: "Data Audit",
                  desc: "We analyze your current data structures and manual touchpoints to identify bottlenecks."
                },
                {
                  icon: <Settings className="text-accent" />,
                  title: "Workflow Design",
                  desc: "Our engineers map out the ideal automated path for your operations using custom logic."
                },
                {
                  icon: <Cpu className="text-accent" />,
                  title: "Integration",
                  desc: "We connect your existing tools into a unified, automated ecosystem with zero downtime."
                },
                {
                  icon: <Activity className="text-accent" />,
                  title: "Optimization",
                  desc: "Continuous monitoring and AI-driven improvements to ensure your flows stay peak."
                }
              ].map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.2 }}
                  viewport={{ once: true }}
                  className="relative group"
                >
                  <div className="bg-bg p-10 rounded-[3rem] border border-border shadow-xl shadow-black/5 group-hover:shadow-accent/10 transition-all duration-500 relative z-10 h-full">
                    <div className="text-6xl font-black text-border/30 absolute top-6 right-8 group-hover:text-accent/10 transition-colors">
                      0{idx + 1}
                    </div>
                    <div className="w-20 h-20 bg-accent/10 rounded-[2rem] flex items-center justify-center mb-8 shadow-inner group-hover:scale-110 transition-transform duration-500">
                      {step.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-text mb-4">{step.title}</h3>
                    <p className="text-text-muted font-medium leading-relaxed">{step.desc}</p>
                  </div>
                  {idx < 3 && (
                    <div className="hidden lg:block absolute top-1/2 -right-6 w-12 h-px bg-border z-0" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand -z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand via-indigo-600 to-brand opacity-50 -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: "Automations Live", value: "100+" },
              { label: "Hours Saved", value: "1M+" },
              { label: "Client Satisfaction", value: "99%" },
              { label: "Global Partners", value: "40+" }
            ].map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1, type: "spring" }}
                viewport={{ once: true }}
              >
                <div className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tighter">{stat.value}</div>
                <div className="text-white/40 text-xs font-black uppercase tracking-[0.2em]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto glass-dark rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden border border-white/10"
        >
          <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-brand/30 blur-[120px] rounded-full -mr-80 -mt-80 animate-pulse-soft" />
          <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-accent/20 blur-[100px] rounded-full -ml-60 -mb-60 animate-pulse-soft" />
          
          <div className="relative z-10">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-7xl font-black text-white mb-8 tracking-tighter leading-tight"
            >
              Ready to <span className="text-brand">Scale</span> Your <br /> Business Intelligence?
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-white/60 text-xl mb-12 max-w-3xl mx-auto font-medium leading-relaxed"
            >
              Join hundreds of forward-thinking enterprises that leverage Weblozy to power their autonomous growth.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6"
            >
              <Link
                to="/contact"
                className="w-full sm:w-auto bg-brand text-white px-12 py-6 rounded-[2rem] font-black text-xl hover:bg-brand-hover transition-all shadow-2xl shadow-brand/40 hover:scale-105 active:scale-95"
              >
                Get a Free Audit
              </Link>
              <Link
                to="/case-studies"
                className="w-full sm:w-auto glass text-text px-12 py-6 rounded-[2rem] font-black text-xl hover:bg-bg-alt transition-all border border-border/50"
              >
                View Case Studies
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
