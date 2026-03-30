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
  const [showChapterTitle, setShowChapterTitle] = useState(true);

  const currentChapter = chapters[currentChapterIdx];
  const currentSlide = currentChapter.slides[currentSlideIdx];

  const enterChapter = () => {
    setShowChapterTitle(false);
  };

  const goToChapter = (index: number) => {
    setDirection(index > currentChapterIdx ? 1 : -1);
    setCurrentChapterIdx(index);
    setCurrentSlideIdx(0);
    setShowChapterTitle(true);
  };

  const nextSlide = () => {
    if (showChapterTitle) {
      enterChapter();
      return;
    }
    if (currentSlideIdx < currentChapter.slides.length - 1) {
      setDirection(1);
      setCurrentSlideIdx(prev => prev + 1);
    } else if (currentChapterIdx < chapters.length - 1) {
      setDirection(1);
      setCurrentChapterIdx(prev => prev + 1);
      setCurrentSlideIdx(0);
      setShowChapterTitle(true);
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
      setShowChapterTitle(false);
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
        <header className="p-4 md:p-6 flex justify-between items-center shrink-0">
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
        <main className="flex-1 relative flex flex-col p-4 md:p-8 overflow-hidden">
          <AnimatePresence mode="wait">
            {showChapterTitle ? (
              <motion.div
                key={`chapter-title-${currentChapterIdx}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.6, type: 'spring', bounce: 0.3 }}
                className="m-auto w-full max-w-4xl text-center"
              >
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="mb-8"
                >
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700/50 text-slate-400 text-sm font-medium mb-8">
                    <span>{lang === 'en' ? 'Chapter' : '章节'} {currentChapterIdx + 1} / {chapters.length}</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6, type: 'spring', bounce: 0.2 }}
                  className={`inline-flex p-6 rounded-3xl ${currentChapter.bgColor} border border-white/10 shadow-2xl mb-8`}
                >
                  <IconComponent size={80} className={currentChapter.color} />
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400"
                >
                  {currentChapter.title[lang]}
                </motion.h2>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="flex items-center justify-center gap-4 text-slate-400"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                    <span className="text-sm">{currentChapter.slides.length} {lang === 'en' ? 'slides' : '页幻灯片'}</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="mt-16"
                >
                  <button
                    onClick={enterChapter}
                    className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-slate-950 hover:bg-slate-200 transition-all font-medium text-lg shadow-xl shadow-white/10 hover:shadow-white/20 hover:scale-105"
                  >
                    {lang === 'en' ? 'Start Chapter' : '开始章节'}
                    <ChevronRight size={24} />
                  </button>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1, duration: 0.5 }}
                  className="mt-8 text-slate-500 text-sm"
                >
                  {lang === 'en' ? 'Press Space or → to continue' : '按空格键或 → 继续'}
                </motion.div>
              </motion.div>
            ) : (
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
                <div className="flex-1 bg-slate-900/40 backdrop-blur-xl border border-slate-800/50 rounded-3xl p-4 md:p-8 shadow-2xl overflow-hidden">
                  <div className="grid md:grid-cols-2 gap-6 md:gap-12 items-center h-full">
                    <div className="space-y-4 md:space-y-6 overflow-y-auto pr-2">
                      <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
                        {currentSlide.desc[lang]}
                      </p>
                      <ul className="space-y-3 md:space-y-4 mt-4 md:mt-8">
                        {currentSlide.bullets.map((bullet, i) => (
                          <li key={i} className="flex items-start gap-2 md:gap-3 text-slate-300">
                            <CheckCircle2 className="text-emerald-400 shrink-0" size={18} />
                            <span className="text-sm md:text-base">{bullet[lang]}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="relative h-40 md:h-48 lg:h-64 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-center overflow-hidden shadow-inner shrink-0">
                      <VisualRenderer chapterId={currentChapter.id} slideIndex={currentSlideIdx} />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Footer Controls */}
        <footer className="p-4 md:p-6 flex justify-between items-center shrink-0">
          <button
            onClick={prevSlide}
            disabled={currentChapterIdx === 0 && (showChapterTitle || currentSlideIdx === 0)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed transition-all border border-slate-800 ${showChapterTitle ? 'opacity-0 pointer-events-none' : ''}`}
          >
            <ChevronLeft size={20} /> {lang === 'en' ? 'Previous' : '上一页'}
          </button>
          
          {/* Slide Indicators */}
          <div className={`flex gap-2 ${showChapterTitle ? 'opacity-0' : ''}`}>
            {currentChapter.slides.map((_, idx) => (
              <div 
                key={idx} 
                className={`w-2 h-2 rounded-full transition-all ${idx === currentSlideIdx ? 'bg-white w-6' : 'bg-slate-700'}`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            disabled={currentChapterIdx === chapters.length - 1 && currentSlideIdx === currentChapter.slides.length - 1 && !showChapterTitle}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-950 hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all font-medium shadow-lg shadow-white/10"
          >
            {showChapterTitle 
              ? (lang === 'en' ? 'Start Chapter' : '开始章节') 
              : (lang === 'en' ? 'Next' : '下一页')} <ChevronRight size={20} />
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
              onClick={() => goToChapter(index)}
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
