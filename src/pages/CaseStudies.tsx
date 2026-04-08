import { motion, AnimatePresence } from 'motion/react';
import { Zap, X, ArrowRight, Loader2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { firebaseService, CaseStudy as CaseStudyType } from '../services/firebaseService';

export default function CaseStudies() {
  const [studies, setStudies] = useState<CaseStudyType[]>([]);
  const [selectedStudyIndex, setSelectedStudyIndex] = useState<number | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudies = async () => {
      try {
        const data = await firebaseService.getCaseStudies();
        setStudies(data);
      } catch (error) {
        console.error('Error fetching case studies:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStudies();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedStudyIndex !== null) {
        if (e.key === 'ArrowRight') {
          setSlideIndex((s) => (s < 2 ? s + 1 : s));
        }
        if (e.key === 'ArrowLeft') {
          setSlideIndex((s) => (s > 0 ? s - 1 : s));
        }
        if (e.key === 'Escape') setSelectedStudyIndex(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedStudyIndex]);

  useEffect(() => {
    // reset slide when a new study is opened
    setSlideIndex(0);
  }, [selectedStudyIndex]);

  const nextStudy = () => {
    if (selectedStudyIndex !== null) {
      setSelectedStudyIndex((selectedStudyIndex + 1) % studies.length);
    }
  };

  const prevStudy = () => {
    if (selectedStudyIndex !== null) {
      setSelectedStudyIndex((selectedStudyIndex - 1 + studies.length) % studies.length);
    }
  };

  if (loading) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-brand" size={48} />
      </div>
    );
  }

  const selectedStudy = selectedStudyIndex !== null ? studies[selectedStudyIndex] : null;

  return (
    <div className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full bg-brand/10 text-brand text-xs font-bold uppercase tracking-widest mb-4 border border-brand/20"
          >
            Success Stories
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-text mb-6 tracking-tighter"
          >
            Proven <span className="text-brand">Impact</span> <br /> Through Automation
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-text-muted max-w-2xl mx-auto font-medium"
          >
            Explore how we've helped leading companies transform their operations and achieve exponential growth.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {studies.map((study, idx) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedStudyIndex(idx)}
              className="glass rounded-[2.5rem] overflow-hidden border border-border/50 hover:border-brand/50 transition-all group flex flex-col h-full cursor-pointer"
            >
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={study.image}
                  alt={study.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-4 left-4 bg-brand text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg">
                  {study.result}
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <div className="text-xs font-black uppercase tracking-widest text-brand mb-3">{study.client}</div>
                <h3 className="text-2xl font-bold text-text mb-4 group-hover:text-brand transition-colors">{study.title}</h3>
                <p className="text-text-muted mb-8 line-clamp-3 font-medium flex-grow">{study.description}</p>
                
                <div className="w-full bg-bg-alt text-text py-4 rounded-2xl font-bold group-hover:bg-brand group-hover:text-white transition-all border border-border group-hover:border-brand flex items-center justify-center space-x-2">
                  <span>Read Full Story</span>
                  <ArrowRight size={18} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Full Story Modal */}
      <AnimatePresence>
        {selectedStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedStudyIndex(null)}
          >
            <div className="relative w-full max-w-4xl flex items-center">
              {/* Navigation Buttons */}
              <button
                onClick={(e) => { e.stopPropagation(); prevStudy(); }}
                className="absolute -left-4 md:-left-20 w-12 h-12 md:w-16 md:h-16 bg-white/10 hover:bg-brand rounded-full flex items-center justify-center text-white transition-all z-20 border border-white/20 backdrop-blur-md"
              >
                <ChevronLeft size={32} />
              </button>

              <motion.div
                key={selectedStudy.id}
                initial={{ scale: 0.9, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.9, y: 20, opacity: 0 }}
                className="bg-bg w-full max-h-[90vh] rounded-[3rem] overflow-hidden shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedStudyIndex(null)}
                  className="absolute top-6 right-6 w-12 h-12 bg-bg-alt rounded-full flex items-center justify-center text-text hover:bg-brand hover:text-white transition-all z-10 border border-border"
                >
                  <X size={24} />
                </button>

                {/* Simple 3-slide carousel inside modal */}
                <div className="relative h-[75vh]">
                  <div className="overflow-hidden h-full rounded-b-[3rem]">
                    <div
                      className="h-full flex transition-transform duration-300"
                      style={{ transform: `translateX(-${slideIndex * 100}%)` }}
                    >
                      {/* Slide 0: Cover */}
                      <div className="w-full flex-shrink-0 h-full overflow-auto">
                        <div className="aspect-video relative">
                          <img
                            src={selectedStudy.image}
                            alt={selectedStudy.title}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
                          <div className="absolute bottom-8 left-8 right-8">
                            <div className="text-xs font-black uppercase tracking-widest text-brand mb-2">{selectedStudy.client}</div>
                            <h2 className="text-3xl md:text-5xl font-black text-text tracking-tighter">{selectedStudy.title}</h2>
                          </div>
                        </div>
                        <div className="p-8 md:p-12">
                          <p className="text-text-muted font-medium leading-relaxed">{selectedStudy.summary || selectedStudy.description}</p>
                        </div>
                      </div>

                      {/* Slide 1: Challenge/Solution/Impact */}
                      <div className="w-full flex-shrink-0 h-full overflow-auto p-8 md:p-12">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                          <div className="glass p-6 rounded-3xl border border-border/50">
                            <div className="text-xs font-black uppercase tracking-widest text-text-muted mb-2">Challenge</div>
                            <p className="text-text font-medium">{selectedStudy.fullStory?.challenge || 'Identifying operational bottlenecks and manual inefficiencies.'}</p>
                          </div>
                          <div className="glass p-6 rounded-3xl border border-border/50">
                            <div className="text-xs font-black uppercase tracking-widest text-text-muted mb-2">Solution</div>
                            <p className="text-text font-medium">{selectedStudy.fullStory?.solution || 'Implementing custom AI-driven workflow automation.'}</p>
                          </div>
                          <div className="glass p-6 rounded-3xl border border-border/50">
                            <div className="text-xs font-black uppercase tracking-widest text-text-muted mb-2">Impact</div>
                            <p className="text-text font-medium">{selectedStudy.fullStory?.impact || 'Significant reduction in manual labor and error rates.'}</p>
                          </div>
                        </div>

                        <div className="space-y-6">
                          <h3 className="text-2xl font-bold text-text">The Journey</h3>
                          <div className="text-text-muted font-medium leading-relaxed space-y-4">
                            {selectedStudy.results?.length ? (
                              <ul className="list-disc pl-5 space-y-2">
                                {selectedStudy.results.map((res, i) => (
                                  <li key={i}>{res}</li>
                                ))}
                              </ul>
                            ) : (
                              <p>We worked closely with {selectedStudy.client} to understand their unique challenges. By deploying our proprietary automation engine, we were able to achieve a {selectedStudy.result} improvement in their core operations.</p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Slide 2: Result / CTA */}
                      <div className="w-full flex-shrink-0 h-full overflow-auto p-8 md:p-12">
                        <div className="flex flex-col items-start space-y-8">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-brand/10 rounded-xl flex items-center justify-center text-brand">
                              <Zap size={24} />
                            </div>
                            <div>
                              <div className="text-xs font-black uppercase tracking-widest text-text-muted">Result Achieved</div>
                              <div className="text-2xl md:text-3xl font-bold text-text">{selectedStudy.result}</div>
                            </div>
                          </div>
                          <p className="text-text-muted font-medium leading-relaxed">{selectedStudy.conclusion || 'Contact us to learn how we can achieve similar results for your business.'}</p>

                          <Link to="/contact" className="w-full sm:w-auto bg-brand text-white px-8 py-4 rounded-2xl font-bold hover:bg-brand-hover transition-all shadow-xl shadow-brand/20">
                            Get Similar Results
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* slide arrows */}
                  <button
                    onClick={(e) => { e.stopPropagation(); setSlideIndex((s) => Math.max(0, s - 1)); }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/10 hover:bg-brand rounded-full flex items-center justify-center text-white transition-all z-10 border border-white/20"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); setSlideIndex((s) => Math.min(2, s + 1)); }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/10 hover:bg-brand rounded-full flex items-center justify-center text-white transition-all z-10 border border-white/20"
                  >
                    <ChevronRight size={20} />
                  </button>

                  {/* dots */}
                  <div className="absolute left-1/2 -translate-x-1/2 bottom-6 flex items-center space-x-2">
                    {[0, 1, 2].map((i) => (
                      <button
                        key={i}
                        onClick={(e) => { e.stopPropagation(); setSlideIndex(i); }}
                        className={`w-3 h-3 rounded-full ${i === slideIndex ? 'bg-brand' : 'bg-white/30'}`}
                        aria-label={`Go to slide ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>

              <button
                onClick={(e) => { e.stopPropagation(); nextStudy(); }}
                className="absolute -right-4 md:-right-20 w-12 h-12 md:w-16 md:h-16 bg-white/10 hover:bg-brand rounded-full flex items-center justify-center text-white transition-all z-20 border border-white/20 backdrop-blur-md"
              >
                <ChevronRight size={32} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
