import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles, GitBranch, Database, Terminal, Wrench,
  BrainCircuit, Zap, Globe, PlayCircle, ChevronRight,
  ChevronLeft, Code2, CheckCircle2, Languages
} from 'lucide-react';
import { chapters } from './data';
import VisualRenderer from './components/VisualRenderer';

const iconMap: Record<string, any> = {
  Sparkles, GitBranch, Database, Terminal, Wrench,
  BrainCircuit, Zap, Globe, PlayCircle, Code2
};

export default function App() {
  const [currentChapterIdx, setCurrentChapterIdx] = useState(0);
  const [currentSlideIdx, setCurrentSlideIdx] = useState(0);
  const [lang, setLang] = useState<'en' | 'zh'>('en');
  const [direction, setDirection] = useState(0);

  const currentChapter = chapters[currentChapterIdx];
  const currentSlide = currentChapter.slides[currentSlideIdx];

  const nextSlide = () => {
    if (currentSlideIdx < currentChapter.slides.length - 1) {
      setDirection(1);
      setCurrentSlideIdx(prev => prev + 1);
    } else if (currentChapterIdx < chapters.length - 1) {
      setDirection(1);
      setCurrentChapterIdx(prev => prev + 1);
      setCurrentSlideIdx(0);
    }
  };

  const prevSlide = () => {
    if (currentSlideIdx > 0) {
      setDirection(-1);
      setCurrentSlideIdx(prev => prev - 1);
    } else if (currentChapterIdx > 0) {
      setDirection(-1);
      setCurrentChapterIdx(prev => prev - 1);
      setCurrentSlideIdx(chapters[currentChapterIdx - 1].slides.length - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentChapterIdx, currentSlideIdx]);

  const toggleLang = () => {
    setLang(prev => prev === 'en' ? 'zh' : 'en');
  };

  const IconComponent = iconMap[currentChapter.iconName] || Sparkles;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 overflow-x-hidden font-sans selection:bg-purple-500/30">
      {/* Background effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[128px]"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[128px]"></div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 min-h-screen flex flex-col pr-24">
        {/* Header */}
        <header className="p-8 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
              <Sparkles className="text-white" size={20} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
              {lang === 'en' ? 'Vibe Coding 101' : 'Vibe 编程 101'}
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleLang}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors border border-slate-700"
            >
              <Languages size={16} />
              <span className="text-sm font-medium">{lang === 'en' ? 'English' : '中文'}</span>
            </button>
            <div className="text-sm font-medium text-slate-400 bg-slate-900/50 px-4 py-2 rounded-full border border-slate-800">
              {currentChapterIdx + 1}.{currentSlideIdx + 1} / {chapters.length}.{currentChapter.slides.length}
            </div>
          </div>
        </header>

        {/* Slide Content */}
        <main className="flex-1 relative flex p-8 md:p-16">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`${currentChapterIdx}-${currentSlideIdx}`}
              custom={direction}
              variants={{
                enter: (dir: number) => ({
                  x: dir > 0 ? 100 : -100,
                  opacity: 0,
                  scale: 0.95
                }),
                center: {
                  x: 0,
                  opacity: 1,
                  scale: 1,
                  transition: { duration: 0.5, type: 'spring', bounce: 0.2 }
                },
                exit: (dir: number) => ({
                  x: dir < 0 ? 100 : -100,
                  opacity: 0,
                  scale: 0.95,
                  transition: { duration: 0.3 }
                })
              }}
              initial="enter"
              animate="center"
              exit="exit"
              className="m-auto w-full max-w-5xl"
            >
              {/* Slide Header */}
              <div className="mb-12 flex items-center gap-6">
                <div className={`p-4 rounded-2xl ${currentChapter.bgColor} border border-white/5 shadow-xl`}>
                  <IconComponent size={40} className={currentChapter.color} />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">
                    {currentChapter.title[lang]}
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                    {currentSlide.title[lang]}
                  </h2>
                </div>
              </div>

              {/* Slide Body */}
              <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-800/50 rounded-3xl p-8 md:p-12 shadow-2xl">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div className="space-y-6">
                    <p className="text-xl text-slate-300 leading-relaxed">
                      {currentSlide.desc[lang]}
                    </p>
                    <ul className="space-y-4 mt-8">
                      {currentSlide.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-center gap-3 text-slate-300">
                          <CheckCircle2 className="text-emerald-400 shrink-0" size={20} />
                          <span>{bullet[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="relative h-64 md:h-80 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-center overflow-hidden shadow-inner p-4">
                    <VisualRenderer chapterId={currentChapter.id} slideIndex={currentSlideIdx} />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Footer Controls */}
        <footer className="p-8 flex justify-between items-center">
          <button
            onClick={prevSlide}
            disabled={currentChapterIdx === 0 && currentSlideIdx === 0}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed transition-all border border-slate-800"
          >
            <ChevronLeft size={20} /> {lang === 'en' ? 'Previous' : '上一页'}
          </button>
          
          {/* Slide Indicators */}
          <div className="flex gap-2">
            {currentChapter.slides.map((_, idx) => (
              <div 
                key={idx} 
                className={`w-2 h-2 rounded-full transition-all ${idx === currentSlideIdx ? 'bg-white w-6' : 'bg-slate-700'}`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            disabled={currentChapterIdx === chapters.length - 1 && currentSlideIdx === currentChapter.slides.length - 1}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-950 hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all font-medium shadow-lg shadow-white/10"
          >
            {lang === 'en' ? 'Next' : '下一页'} <ChevronRight size={20} />
          </button>
        </footer>
      </div>

      {/* Right Navigation */}
      <nav className="fixed right-0 top-0 bottom-0 w-24 flex flex-col items-center justify-center gap-4 border-l border-slate-800/50 bg-slate-950/80 backdrop-blur-xl z-50">
        {chapters.map((chapter, index) => {
          const NavIcon = iconMap[chapter.iconName] || Sparkles;
          return (
            <button
              key={chapter.id}
              onClick={() => {
                setDirection(index > currentChapterIdx ? 1 : -1);
                setCurrentChapterIdx(index);
                setCurrentSlideIdx(0);
              }}
              className={`relative p-3 rounded-xl transition-all duration-300 group ${
                currentChapterIdx === index 
                  ? 'bg-slate-800 shadow-lg border border-slate-700' 
                  : 'hover:bg-slate-900 border border-transparent'
              }`}
            >
              <NavIcon
                size={24}
                className={currentChapterIdx === index ? chapter.color : 'text-slate-500 group-hover:text-slate-300'}
              />
              
              {/* Tooltip */}
              <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-4 py-2 bg-slate-800 text-white text-sm font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl border border-slate-700">
                {chapter.title[lang]}
              </div>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
