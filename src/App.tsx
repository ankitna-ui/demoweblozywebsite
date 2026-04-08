import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackgroundElements from './components/BackgroundElements';
import Home from './pages/Home';
import Demo from './pages/Demo';
import CaseStudies from './pages/CaseStudies';
import Contact from './pages/Contact';
import Setup from './pages/Setup';
import Login from './pages/Login';
import Admin from './pages/Admin';
import ThemeSwitcher from './components/ThemeSwitcher';
import { ThemeProvider } from './context/ThemeContext';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-bg font-sans text-text selection:bg-brand/20 selection:text-brand transition-colors duration-300">
          <BackgroundElements />
          <Navbar />
          <main>
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/demo" element={<Demo />} />
                <Route path="/case-studies" element={<CaseStudies />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/setup" element={<Setup />} />
                <Route path="/login" element={<Login />} />
                <Route path="/admin" element={<Admin />} />
              </Routes>
            </AnimatePresence>
          </main>
          <Footer />
          <ThemeSwitcher />
        </div>
      </Router>
    </ThemeProvider>
  );
}
