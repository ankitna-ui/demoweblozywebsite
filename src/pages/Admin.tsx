import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useSpring, useTransform, animate } from 'motion/react';
import { auth, firebaseConfig } from '../lib/firebase';
import { initializeApp, deleteApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { firebaseService, Demo, CaseStudy } from '../services/firebaseService';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Video, 
  BookOpen, 
  Plus, 
  Trash2, 
  Edit2, 
  LogOut, 
  Save, 
  X, 
  Loader2,
  Database,
  ExternalLink,
  Users,
  Shield,
  UserPlus,
  Key,
  Mail,
  CheckCircle2,
  AlertCircle,
  Eye,
  Settings,
  Activity,
  ArrowUpRight,
  Clock,
  Search,
  Bell,
  ChevronRight,
  Zap
} from 'lucide-react';

// --- Components ---

const AnimatedCounter = ({ value, duration = 2 }: { value: number | string, duration?: number }) => {
  const [count, setCount] = useState(0);
  const numericValue = typeof value === 'number' ? value : 0;

  useEffect(() => {
    const controls = animate(0, numericValue, {
      duration,
      onUpdate: (latest) => setCount(Math.floor(latest)),
    });
    return () => controls.stop();
  }, [numericValue, duration]);

  return <span>{typeof value === 'number' ? count : value}</span>;
};

const StatCard = ({ label, value, icon, color, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    whileHover={{ y: -5, scale: 1.02 }}
    className="glass-dark p-6 rounded-3xl border border-border/50 relative overflow-hidden group"
  >
    <div className={`absolute top-0 right-0 w-32 h-32 ${color} blur-[50px] opacity-20 -mr-16 -mt-16 group-hover:opacity-40 transition-opacity`} />
    <div className="relative z-10 flex justify-between items-start">
      <div>
        <p className="text-text-muted text-xs font-black uppercase tracking-widest mb-2">{label}</p>
        <h3 className="text-4xl font-black text-text tracking-tighter">
          <AnimatedCounter value={value} />
        </h3>
      </div>
      <div className={`p-4 rounded-2xl bg-bg-alt border border-border/50 text-text group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
    </div>
  </motion.div>
);

const ActivityItem = ({ title, time, icon, color }: any) => (
  <div className="flex items-center space-x-4 p-4 rounded-2xl hover:bg-bg-alt transition-colors group">
    <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center flex-shrink-0`}>
      {icon}
    </div>
    <div className="flex-grow">
      <h4 className="text-sm font-bold text-text group-hover:text-brand transition-colors">{title}</h4>
      <p className="text-xs text-text-muted flex items-center space-x-1">
        <Clock size={10} />
        <span>{time}</span>
      </p>
    </div>
    <ChevronRight size={14} className="text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
  </div>
);

// --- Main Component ---

export default function Admin() {
  const [activeTab, setActiveTab] = useState<'demos' | 'caseStudies' | 'admins' | 'settings'>('demos');
  const [demos, setDemos] = useState<Demo[]>([]);
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [admins, setAdmins] = useState<string[]>([]);
  const [globalSettings, setGlobalSettings] = useState<any>(null);
  const [contactInfo, setContactInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [editData, setEditData] = useState<any>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isPreviewing, setIsPreviewing] = useState<CaseStudy | null>(null);
  
  // Admin Creation State
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [adminCreationLoading, setAdminCreationLoading] = useState(false);
  const [adminCreationStatus, setAdminCreationStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (!user) {
        navigate('/login');
        return;
      }
      
      const authorizedAdmins = await firebaseService.getAdmins();
      if (!authorizedAdmins.includes(user.uid)) {
        navigate('/login');
      } else {
        fetchData();
      }
    });
    return () => unsubscribe();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [d, cs, a, gs, ci] = await Promise.all([
        firebaseService.getDemos(),
        firebaseService.getCaseStudies(),
        firebaseService.getAdmins(),
        firebaseService.getGlobalSettings(),
        firebaseService.getContactInfo()
      ]);
      setDemos(d);
      setCaseStudies(cs);
      setAdmins(a);
      setGlobalSettings(gs);
      setContactInfo(ci);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    auth.signOut();
    navigate('/login');
  };

  const handleSeed = async () => {
    if (confirm('This will overwrite existing data with default values. Continue?')) {
      setLoading(true);
      await firebaseService.seedData();
      await fetchData();
    }
  };

  const handleDelete = async (type: 'demo' | 'caseStudy' | 'admin', id: string) => {
    if (confirm(`Are you sure you want to delete this ${type}?`)) {
      if (type === 'demo') await firebaseService.deleteDemo(id);
      else if (type === 'caseStudy') await firebaseService.deleteCaseStudy(id);
      else await firebaseService.removeAdmin(id);
      fetchData();
    }
  };

  const handleSave = async () => {
    try {
      if (activeTab === 'demos') {
        if (isAdding) await firebaseService.addDemo(editData);
        else await firebaseService.updateDemo(editData.id, editData);
      } else if (activeTab === 'caseStudies') {
        if (isAdding) await firebaseService.addCaseStudy(editData);
        else await firebaseService.updateCaseStudy(editData.id, editData);
      } else if (activeTab === 'settings') {
        await firebaseService.updateGlobalSettings(globalSettings);
        await firebaseService.updateContactInfo(contactInfo);
      }
      setIsEditing(null);
      setIsAdding(false);
      setEditData(null);
      fetchData();
    } catch (error) {
      alert('Error saving data');
    }
  };

  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminCreationLoading(true);
    setAdminCreationStatus(null);

    let secondaryApp;
    try {
      secondaryApp = initializeApp(firebaseConfig, 'secondary');
      const secondaryAuth = getAuth(secondaryApp);
      
      const userCredential = await createUserWithEmailAndPassword(secondaryAuth, newAdminEmail, newAdminPassword);
      await firebaseService.addAdmin(userCredential.user.uid);
      
      setAdminCreationStatus({ type: 'success', message: `Admin created! UID: ${userCredential.user.uid}` });
      setNewAdminEmail('');
      setNewAdminPassword('');
      fetchData();
    } catch (error: any) {
      setAdminCreationStatus({ type: 'error', message: error.message });
    } finally {
      if (secondaryApp) await deleteApp(secondaryApp);
      setAdminCreationLoading(false);
    }
  };

  const updateUrlAndPreview = (url: string) => {
    const previewUrl = `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`;
    setEditData({ ...editData, url, image: url ? previewUrl : editData.image });
  };

  const startEdit = (item: any) => {
    setIsEditing(item.id);
    setEditData({ ...item });
  };

  const startAdd = () => {
    setIsAdding(true);
    const newId = Date.now().toString();
    if (activeTab === 'demos') {
      setEditData({
        id: newId,
        title: '',
        category: '',
        url: '',
        image: '',
        description: '',
        results: [''],
        fullStory: { challenge: '', solution: '', impact: '' }
      });
    } else {
      setEditData({
        id: newId,
        title: '',
        client: '',
        category: '',
        result: '',
        image: '',
        description: '',
        results: [''],
        fullStory: { challenge: '', solution: '', impact: '' }
      });
    }
  };

  if (loading && !demos.length) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <Loader2 className="animate-spin text-brand" size={48} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg text-text selection:bg-brand/30">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand/10 blur-[120px] rounded-full animate-pulse-soft" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-500/10 blur-[120px] rounded-full animate-pulse-soft" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 grid-bg opacity-[0.03]" />
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-dark border-b border-white/5">
        <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center shadow-lg shadow-brand/20">
                <LayoutDashboard className="text-white" size={20} />
              </div>
              <div>
                <h1 className="text-lg font-black tracking-tight">Admin Console</h1>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-[10px] uppercase tracking-widest text-text-muted font-black">System Online</span>
                </div>
              </div>
            </div>

            <nav className="hidden md:flex items-center space-x-1 bg-bg-alt p-1 rounded-xl border border-border/50">
              {[
                { id: 'demos', label: 'Demos', icon: <Video size={16} /> },
                { id: 'caseStudies', label: 'Case Studies', icon: <BookOpen size={16} /> },
                { id: 'admins', label: 'Admins', icon: <Users size={16} /> },
                { id: 'settings', label: 'Settings', icon: <Settings size={16} /> }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`relative px-5 py-2 rounded-lg text-sm font-bold transition-all flex items-center space-x-2 ${activeTab === tab.id ? 'text-white' : 'text-text-muted hover:text-text hover:bg-bg-alt'}`}
                >
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-brand rounded-lg -z-10 shadow-lg shadow-brand/20"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 px-4 py-2 bg-bg-alt rounded-xl border border-border/50">
              <Search size={16} className="text-text-muted" />
              <input type="text" placeholder="Search..." className="bg-transparent border-none outline-none text-sm w-32 focus:w-48 transition-all" />
            </div>
            <button className="p-2.5 bg-bg-alt border border-border/50 rounded-xl text-text-muted hover:text-text transition-all relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-brand rounded-full border-2 border-bg" />
            </button>
            <div className="h-8 w-[1px] bg-white/10 mx-2" />
            <button 
              onClick={handleLogout}
              className="flex items-center space-x-2 px-5 py-2.5 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 transition-all hover:text-white text-sm font-bold border border-red-500/20"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 pt-32 pb-20 px-6 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Column: Stats & Activity */}
          <div className="lg:col-span-1 space-y-8">
            <div className="space-y-4">
              <StatCard label="Total Demos" value={demos.length} icon={<Video size={24} />} color="bg-brand" delay={0.1} />
              <StatCard label="Case Studies" value={caseStudies.length} icon={<BookOpen size={24} />} color="bg-emerald-500" delay={0.2} />
              <StatCard label="Total Admins" value={admins.length} icon={<Shield size={24} />} color="bg-indigo-500" delay={0.3} />
              <StatCard label="System Status" value="Healthy" icon={<Activity size={24} />} color="bg-amber-500" delay={0.4} />
            </div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="glass-dark p-8 rounded-[2.5rem] border border-white/5"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-black tracking-tight">Recent Activity</h3>
                <Activity size={18} className="text-brand" />
              </div>
              <div className="space-y-2">
                <ActivityItem title="New Demo Added" time="2 hours ago" icon={<Video size={16} />} color="bg-brand/10 text-brand" />
                <ActivityItem title="Case Study Published" time="5 hours ago" icon={<BookOpen size={16} />} color="bg-emerald-500/10 text-emerald-500" />
                <ActivityItem title="Admin User Created" time="1 day ago" icon={<UserPlus size={16} />} color="bg-indigo-500/10 text-indigo-500" />
                <ActivityItem title="Settings Updated" time="2 days ago" icon={<Settings size={16} />} color="bg-amber-500/10 text-amber-500" />
              </div>
              <button className="w-full mt-6 py-3 text-xs font-bold text-text-muted hover:text-text transition-colors border-t border-white/5">
                View All Activity
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="glass-dark p-8 rounded-[2.5rem] border border-white/5 bg-gradient-to-br from-brand/20 to-transparent"
            >
              <Zap className="text-brand mb-4" size={32} />
              <h3 className="text-lg font-black mb-2">Need Help?</h3>
              <p className="text-sm text-text-muted mb-6">Our support team is available 24/7 to assist you with dashboard management.</p>
              <button className="w-full py-3 bg-brand text-white rounded-2xl font-bold text-sm hover:bg-brand-hover transition-all shadow-lg shadow-brand/20">
                Contact Support
              </button>
            </motion.div>
          </div>

          {/* Right Column: Main Content */}
          <div className="lg:col-span-3 space-y-8">
            <AnimatePresence mode="wait">
              {activeTab === 'settings' ? (
                <motion.div
                  key="settings-tab"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid grid-cols-1 xl:grid-cols-2 gap-8"
                >
                  {/* Global Settings */}
                  <div className="glass-dark p-10 rounded-[3rem] border border-white/5 shadow-2xl">
                    <div className="flex items-center space-x-4 mb-10">
                      <div className="p-3 bg-brand/10 rounded-2xl text-brand">
                        <Database size={24} />
                      </div>
                      <div>
                        <h2 className="text-2xl font-black tracking-tight">Global Settings</h2>
                        <p className="text-sm text-text-muted">Manage your core company information.</p>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-xs font-black text-text-muted uppercase tracking-widest ml-2">Company Name</label>
                        <input 
                          type="text" 
                          value={globalSettings?.companyName || ''}
                          onChange={(e) => setGlobalSettings({ ...globalSettings, companyName: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-brand outline-none transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-black text-text-muted uppercase tracking-widest ml-2">Logo URL</label>
                        <input 
                          type="text" 
                          value={globalSettings?.logo || ''}
                          onChange={(e) => setGlobalSettings({ ...globalSettings, logo: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-brand outline-none transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-black text-text-muted uppercase tracking-widest ml-2">Footer Copyright</label>
                        <input 
                          type="text" 
                          value={globalSettings?.footer?.copyright || ''}
                          onChange={(e) => setGlobalSettings({ ...globalSettings, footer: { ...globalSettings.footer, copyright: e.target.value } })}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-brand outline-none transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-black text-text-muted uppercase tracking-widest ml-2">Footer Description</label>
                        <textarea 
                          value={globalSettings?.footer?.description || ''}
                          onChange={(e) => setGlobalSettings({ ...globalSettings, footer: { ...globalSettings.footer, description: e.target.value } })}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-brand outline-none transition-all font-medium h-32 resize-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="glass-dark p-10 rounded-[3rem] border border-white/5 shadow-2xl flex flex-col">
                    <div className="flex items-center space-x-4 mb-10">
                      <div className="p-3 bg-brand/10 rounded-2xl text-brand">
                        <Mail size={24} />
                      </div>
                      <div>
                        <h2 className="text-2xl font-black tracking-tight">Contact Info</h2>
                        <p className="text-sm text-text-muted">Public contact details for your website.</p>
                      </div>
                    </div>
                    <div className="space-y-6 flex-grow">
                      <div className="space-y-2">
                        <label className="text-xs font-black text-text-muted uppercase tracking-widest ml-2">Email</label>
                        <input 
                          type="email" 
                          value={contactInfo?.email || ''}
                          onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-brand outline-none transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-black text-text-muted uppercase tracking-widest ml-2">Phone</label>
                        <input 
                          type="text" 
                          value={contactInfo?.phone || ''}
                          onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-brand outline-none transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-black text-text-muted uppercase tracking-widest ml-2">Address</label>
                        <input 
                          type="text" 
                          value={contactInfo?.address || ''}
                          onChange={(e) => setContactInfo({ ...contactInfo, address: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-brand outline-none transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-black text-text-muted uppercase tracking-widest ml-2">Maps Embed URL</label>
                        <input 
                          type="text" 
                          value={contactInfo?.mapUrl || ''}
                          onChange={(e) => setContactInfo({ ...contactInfo, mapUrl: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-brand outline-none transition-all font-medium"
                        />
                      </div>
                    </div>
                    <button 
                      onClick={handleSave}
                      className="w-full mt-10 bg-brand text-white py-5 rounded-2xl font-black text-lg hover:bg-brand-hover transition-all shadow-2xl shadow-brand/30 flex items-center justify-center space-x-3"
                    >
                      <Save size={20} />
                      <span>Save All Changes</span>
                    </button>
                  </div>
                </motion.div>
              ) : activeTab === 'admins' ? (
                <motion.div
                  key="admins-tab"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid grid-cols-1 xl:grid-cols-3 gap-8"
                >
                  {/* Admin Creation Form */}
                  <div className="xl:col-span-1">
                    <div className="glass-dark p-10 rounded-[3rem] border border-white/5 shadow-2xl sticky top-32">
                      <div className="flex items-center space-x-4 mb-10">
                        <div className="p-3 bg-brand/10 rounded-2xl text-brand">
                          <UserPlus size={24} />
                        </div>
                        <div>
                          <h2 className="text-2xl font-black tracking-tight">Add Admin</h2>
                          <p className="text-sm text-text-muted">Create a new administrator.</p>
                        </div>
                      </div>
                      
                      <form onSubmit={handleCreateAdmin} className="space-y-6">
                        <div className="space-y-2">
                          <label className="text-xs font-black text-text-muted uppercase tracking-widest ml-2">Email Address</label>
                          <div className="relative">
                            <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                            <input 
                              type="email" 
                              required
                              value={newAdminEmail}
                              onChange={(e) => setNewAdminEmail(e.target.value)}
                              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 focus:border-brand outline-none transition-all font-medium"
                              placeholder="admin@weblozy.com"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-black text-text-muted uppercase tracking-widest ml-2">Password</label>
                          <div className="relative">
                            <Key className="absolute left-5 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                            <input 
                              type="password" 
                              required
                              value={newAdminPassword}
                              onChange={(e) => setNewAdminPassword(e.target.value)}
                              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 focus:border-brand outline-none transition-all font-medium"
                              placeholder="••••••••"
                            />
                          </div>
                        </div>

                        {adminCreationStatus && (
                          <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className={`p-5 rounded-2xl flex items-start space-x-3 text-sm ${adminCreationStatus.type === 'success' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}
                          >
                            {adminCreationStatus.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                            <span className="font-medium">{adminCreationStatus.message}</span>
                          </motion.div>
                        )}

                        <button
                          type="submit"
                          disabled={adminCreationLoading}
                          className="w-full bg-brand text-white py-5 rounded-2xl font-black text-lg hover:bg-brand-hover transition-all shadow-2xl shadow-brand/30 flex items-center justify-center space-x-3 disabled:opacity-50"
                        >
                          {adminCreationLoading ? <Loader2 className="animate-spin" size={20} /> : <span>Create Account</span>}
                        </button>
                      </form>
                    </div>
                  </div>

                  {/* Admin List */}
                  <div className="xl:col-span-2">
                    <div className="glass-dark p-10 rounded-[3rem] border border-white/5 shadow-2xl">
                      <div className="flex items-center justify-between mb-10">
                        <div className="flex items-center space-x-4">
                          <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-500">
                            <Shield size={24} />
                          </div>
                          <div>
                            <h2 className="text-2xl font-black tracking-tight">Authorized Admins</h2>
                            <p className="text-sm text-text-muted">Users with full dashboard access.</p>
                          </div>
                        </div>
                        <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-black uppercase tracking-widest text-text-muted">
                          {admins.length} Total
                        </span>
                      </div>

                      <div className="space-y-4">
                        {admins.map((uid, i) => (
                          <motion.div
                            key={uid}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="flex items-center justify-between p-6 bg-white/5 rounded-[2rem] border border-white/5 group hover:border-brand/30 transition-all"
                          >
                            <div className="flex items-center space-x-6">
                              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 font-black text-lg">
                                {i + 1}
                              </div>
                              <div>
                                <p className="text-[10px] font-black text-text-muted uppercase tracking-widest mb-1">User UID</p>
                                <code className="text-sm font-mono text-text bg-black/20 px-3 py-1 rounded-lg">{uid}</code>
                              </div>
                            </div>
                            {uid !== 'IvPPf9Kj3WVXiBjgtbXY2dEsSyv1' && (
                              <button 
                                onClick={() => handleDelete('admin', uid)}
                                className="p-3 text-text-muted hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                              >
                                <Trash2 size={20} />
                              </button>
                            )}
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="list-tab"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                    <div>
                      <h2 className="text-3xl font-black tracking-tight capitalize">{activeTab} Management</h2>
                      <p className="text-text-muted font-medium">Create, update or remove your {activeTab} entries.</p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <button 
                        onClick={handleSeed}
                        className="flex items-center space-x-2 px-6 py-3 bg-white/5 border border-white/10 rounded-2xl hover:border-brand hover:text-brand transition-all text-sm font-bold"
                      >
                        <Database size={18} />
                        <span>Seed Data</span>
                      </button>
                      <button 
                        onClick={startAdd}
                        className="flex items-center space-x-2 bg-brand text-white px-8 py-4 rounded-2xl font-black text-lg hover:bg-brand-hover transition-all shadow-2xl shadow-brand/30"
                      >
                        <Plus size={24} />
                        <span>New {activeTab === 'demos' ? 'Demo' : 'Study'}</span>
                      </button>
                    </div>
                  </div>

                  {/* List View */}
                  <div className="grid grid-cols-1 gap-6">
                    {(activeTab === 'demos' ? demos : caseStudies).length === 0 ? (
                      <div className="glass-dark p-20 rounded-[4rem] border border-white/5 text-center">
                        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8">
                          {activeTab === 'demos' ? <Video size={48} className="text-text-muted" /> : <BookOpen size={48} className="text-text-muted" />}
                        </div>
                        <h3 className="text-2xl font-black mb-4">No {activeTab} found</h3>
                        <p className="text-text-muted max-w-md mx-auto mb-10 font-medium">Get started by adding your first {activeTab === 'demos' ? 'demo' : 'case study'} to showcase your work.</p>
                        <button 
                          onClick={startAdd}
                          className="bg-brand text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-brand-hover transition-all shadow-2xl shadow-brand/30"
                        >
                          Add {activeTab === 'demos' ? 'Demo' : 'Case Study'}
                        </button>
                      </div>
                    ) : (
                      (activeTab === 'demos' ? demos : caseStudies).map((item, i) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className="glass-dark p-6 rounded-[2.5rem] border border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 hover:border-brand/30 transition-all group relative overflow-hidden"
                        >
                          <div className="flex items-center space-x-8 flex-grow">
                            <div className="w-40 h-24 rounded-3xl overflow-hidden bg-black/40 border border-white/10 relative flex-shrink-0 group-hover:scale-105 transition-transform duration-500">
                              <img src={item.image} alt="" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <a href={activeTab === 'demos' ? (item as any).url : '#'} target="_blank" rel="noopener noreferrer" className="p-3 bg-brand text-white rounded-2xl shadow-xl">
                                  <ExternalLink size={20} />
                                </a>
                              </div>
                            </div>
                            <div className="flex-grow min-w-0">
                              <div className="flex items-center space-x-3 mb-2">
                                <span className="text-[10px] font-black uppercase tracking-widest text-brand bg-brand/10 px-3 py-1 rounded-full border border-brand/20">
                                  {item.category}
                                </span>
                                <h3 className="font-black text-2xl tracking-tight truncate">{item.title}</h3>
                              </div>
                              <p className="text-text-muted font-medium text-sm line-clamp-1 mb-3">
                                {item.description}
                              </p>
                              <div className="flex items-center space-x-4 text-xs font-bold text-text-muted">
                                <span className="flex items-center space-x-1">
                                  <Clock size={12} />
                                  <span>Added 2 days ago</span>
                                </span>
                                <span className="w-1 h-1 bg-white/10 rounded-full" />
                                <span className="flex items-center space-x-1">
                                  <Activity size={12} />
                                  <span>Active</span>
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-3 flex-shrink-0">
                            {activeTab === 'caseStudies' && (
                              <button 
                                onClick={() => setIsPreviewing(item as CaseStudy)}
                                className="p-4 bg-white/5 border border-white/10 rounded-2xl hover:border-brand hover:text-brand transition-all shadow-sm group/btn"
                                title="Preview"
                              >
                                <Eye size={20} className="group-hover/btn:scale-110 transition-transform" />
                              </button>
                            )}
                            <button 
                              onClick={() => startEdit(item)}
                              className="p-4 bg-white/5 border border-white/10 rounded-2xl hover:border-brand hover:text-brand transition-all shadow-sm group/btn"
                              title="Edit"
                            >
                              <Edit2 size={20} className="group-hover/btn:scale-110 transition-transform" />
                            </button>
                            <button 
                              onClick={() => handleDelete(activeTab === 'demos' ? 'demo' : 'caseStudy', item.id)}
                              className="p-4 bg-white/5 border border-white/10 rounded-2xl hover:border-red-500 hover:text-red-500 transition-all shadow-sm group/btn"
                              title="Delete"
                            >
                              <Trash2 size={20} className="group-hover/btn:scale-110 transition-transform" />
                            </button>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Edit/Add Modal */}
      <AnimatePresence>
        {(isEditing || isAdding) && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { setIsEditing(null); setIsAdding(false); setEditData(null); }}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              className="relative w-full max-w-4xl bg-bg-alt rounded-[4rem] border border-white/10 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-10 border-b border-white/5 flex justify-between items-center bg-white/5">
                <div>
                  <h2 className="text-3xl font-black tracking-tight">{isAdding ? 'Add New' : 'Edit'} {activeTab === 'demos' ? 'Demo' : 'Case Study'}</h2>
                  <p className="text-sm text-text-muted font-medium">Fill in the details below to update your content.</p>
                </div>
                <button onClick={() => { setIsEditing(null); setIsAdding(false); setEditData(null); }} className="p-3 hover:bg-white/10 rounded-2xl transition-colors">
                  <X size={28} />
                </button>
              </div>

              <div className="p-10 overflow-y-auto space-y-10 scrollbar-hide">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black text-text-muted uppercase tracking-widest ml-2">Title</label>
                    <input 
                      type="text" 
                      value={editData.title}
                      onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand outline-none transition-all font-medium"
                      placeholder="Enter title..."
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-text-muted uppercase tracking-widest ml-2">Category</label>
                    <input 
                      type="text" 
                      value={editData.category}
                      onChange={(e) => setEditData({ ...editData, category: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand outline-none transition-all font-medium"
                      placeholder="e.g. AI Automation"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-black text-text-muted uppercase tracking-widest ml-2">Image URL</label>
                  <div className="flex gap-4">
                    <input 
                      type="text" 
                      value={editData.image}
                      onChange={(e) => setEditData({ ...editData, image: e.target.value })}
                      className="flex-grow bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand outline-none transition-all font-medium"
                      placeholder="https://..."
                    />
                    <button className="px-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors font-bold text-sm">Browse</button>
                  </div>
                </div>

                {activeTab === 'demos' ? (
                  <>
                    <div className="space-y-3">
                      <label className="text-xs font-black text-text-muted uppercase tracking-widest ml-2">Demo URL</label>
                      <div className="relative">
                        <ExternalLink className="absolute left-5 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                        <input 
                          type="text" 
                          value={editData.url}
                          onChange={(e) => updateUrlAndPreview(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 focus:border-brand outline-none transition-all font-medium"
                          placeholder="https://example.com"
                        />
                      </div>
                      <p className="text-[10px] text-brand font-black uppercase tracking-widest mt-2 ml-2">✨ Image preview will be auto-generated from this URL.</p>
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black text-text-muted uppercase tracking-widest ml-2">Description</label>
                      <textarea 
                        value={editData.description}
                        onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand outline-none transition-all font-medium h-32 resize-none"
                        placeholder="Describe the demo..."
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-xs font-black text-text-muted uppercase tracking-widest ml-2">Client Name</label>
                        <input 
                          type="text" 
                          value={editData.client}
                          onChange={(e) => setEditData({ ...editData, client: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand outline-none transition-all font-medium"
                          placeholder="Client name..."
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-xs font-black text-text-muted uppercase tracking-widest ml-2">Key Result</label>
                        <input 
                          type="text" 
                          value={editData.result}
                          onChange={(e) => setEditData({ ...editData, result: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand outline-none transition-all font-medium"
                          placeholder="e.g. 40% Efficiency Boost"
                        />
                      </div>
                    </div>
                    <div className="space-y-8">
                      <h3 className="text-lg font-black tracking-tight border-b border-white/5 pb-4">Full Story Details</h3>
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-2">The Challenge</label>
                          <textarea 
                            value={editData.fullStory?.challenge || ''}
                            onChange={(e) => setEditData({ ...editData, fullStory: { ...editData.fullStory, challenge: e.target.value } })}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand outline-none transition-all font-medium h-24 resize-none"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-2">The Solution</label>
                          <textarea 
                            value={editData.fullStory?.solution || ''}
                            onChange={(e) => setEditData({ ...editData, fullStory: { ...editData.fullStory, solution: e.target.value } })}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand outline-none transition-all font-medium h-24 resize-none"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-2">The Impact</label>
                          <textarea 
                            value={editData.fullStory?.impact || ''}
                            onChange={(e) => setEditData({ ...editData, fullStory: { ...editData.fullStory, impact: e.target.value } })}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand outline-none transition-all font-medium h-24 resize-none"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-2">Key Highlights (Comma separated)</label>
                          <input 
                            type="text" 
                            value={editData.results?.join(', ') || ''}
                            onChange={(e) => setEditData({ ...editData, results: e.target.value.split(',').map((s: string) => s.trim()) })}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand outline-none transition-all font-medium"
                          />
                        </div>
                      </div>
                    </div>
                  </>
                )}

                <div className="glass-dark p-8 rounded-[3rem] border border-white/5">
                  <label className="text-xs font-black text-text-muted uppercase tracking-widest ml-2 mb-4 block">Visual Preview</label>
                  <div className="aspect-video rounded-[2rem] overflow-hidden bg-black/40 border border-white/10 relative group">
                    {editData.image ? (
                      <img src={editData.image} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-text-muted space-y-4">
                        <Video size={48} className="opacity-20" />
                        <p className="text-sm font-medium italic">No preview available</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-10 border-t border-white/5 bg-white/5 flex justify-end space-x-6">
                <button 
                  onClick={() => { setIsEditing(null); setIsAdding(false); setEditData(null); }}
                  className="px-8 py-4 rounded-2xl font-black text-lg hover:bg-white/10 transition-all"
                >
                  Discard
                </button>
                <button 
                  onClick={handleSave}
                  className="bg-brand text-white px-12 py-4 rounded-2xl font-black text-lg hover:bg-brand-hover transition-all shadow-2xl shadow-brand/30 flex items-center space-x-3"
                >
                  <Save size={24} />
                  <span>{isAdding ? 'Create Entry' : 'Update Changes'}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Preview Modal for Case Studies */}
      <AnimatePresence>
        {isPreviewing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
            onClick={() => setIsPreviewing(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 40 }}
              className="bg-bg w-full max-w-5xl max-h-[90vh] rounded-[4rem] overflow-hidden shadow-2xl relative border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsPreviewing(null)}
                className="absolute top-8 right-8 w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-text hover:bg-brand hover:text-white transition-all z-10 border border-white/10"
              >
                <X size={32} />
              </button>

              <div className="overflow-y-auto h-full scrollbar-hide">
                <div className="aspect-[21/9] relative">
                  <img
                    src={isPreviewing.image}
                    alt={isPreviewing.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent" />
                  <div className="absolute bottom-12 left-12 right-12">
                    <div className="text-xs font-black uppercase tracking-widest text-brand mb-3">{isPreviewing.client}</div>
                    <h2 className="text-4xl md:text-6xl font-black text-text tracking-tighter">{isPreviewing.title}</h2>
                  </div>
                </div>

                <div className="p-12 md:p-20 space-y-20">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    <div className="glass-dark p-8 rounded-[2.5rem] border border-white/5">
                      <div className="text-xs font-black uppercase tracking-widest text-text-muted mb-4">Challenge</div>
                      <p className="text-text font-medium leading-relaxed">{isPreviewing.fullStory?.challenge || "Identifying operational bottlenecks and manual inefficiencies."}</p>
                    </div>
                    <div className="glass-dark p-8 rounded-[2.5rem] border border-white/5">
                      <div className="text-xs font-black uppercase tracking-widest text-text-muted mb-4">Solution</div>
                      <p className="text-text font-medium leading-relaxed">{isPreviewing.fullStory?.solution || "Implementing custom AI-driven workflow automation."}</p>
                    </div>
                    <div className="glass-dark p-8 rounded-[2.5rem] border border-white/5">
                      <div className="text-xs font-black uppercase tracking-widest text-text-muted mb-4">Impact</div>
                      <p className="text-text font-medium leading-relaxed">{isPreviewing.fullStory?.impact || "Significant reduction in manual labor and error rates."}</p>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <h3 className="text-3xl font-black tracking-tight">Key Results</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {isPreviewing.results?.map((res, i) => (
                        <div key={i} className="flex items-center space-x-4 p-6 bg-white/5 rounded-3xl border border-white/5">
                          <div className="w-12 h-12 bg-brand/10 rounded-2xl flex items-center justify-center text-brand">
                            <CheckCircle2 size={24} />
                          </div>
                          <span className="text-lg font-bold text-text">{res}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-8 pt-12 border-t border-white/5">
                    <div className="flex items-center space-x-6">
                      <div className="w-16 h-16 bg-brand/10 rounded-2xl flex items-center justify-center text-brand">
                        <Zap size={32} />
                      </div>
                      <div>
                        <div className="text-xs font-black uppercase tracking-widest text-text-muted mb-1">Total Impact</div>
                        <div className="text-3xl font-black text-text">{isPreviewing.result}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => setIsPreviewing(null)}
                      className="w-full sm:w-auto bg-brand text-white px-12 py-5 rounded-2xl font-black text-xl hover:bg-brand-hover transition-all shadow-2xl shadow-brand/30"
                    >
                      Close Preview
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
