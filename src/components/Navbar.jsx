import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Navbar({ theme, toggleTheme }) {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [hoveredTab, setHoveredTab] = useState(null);

  // Sync active tab state with router pathname
  const currentTab = location.pathname === '/'
    ? 'feed'
    : location.pathname.startsWith('/gallery')
      ? 'gallery'
      : null;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const tabs = [
    { id: 'feed', label: 'Feed', path: '/' },
    { id: 'gallery', label: 'Gallery', path: '/gallery' }
  ];

  return (
    <div className="sticky top-0 z-50 w-full flex justify-center px-4 pt-4 pb-2 transition-all duration-300">
      <div
        className={`w-full max-w-5xl rounded-full transition-all duration-500 flex items-center justify-between px-4 sm:px-6 py-2.5 glass ${scrolled
            ? 'shadow-[0_8px_32px_var(--border-color)] scale-[0.98]'
            : ''
          }`}
      >

        <div className="flex-shrink-0">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:scale-105 transition-transform duration-300">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 00-2 2z" />
              </svg>
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-600 dark:from-white dark:via-slate-200 dark:to-indigo-300 bg-clip-text text-transparent tracking-tight hidden sm:inline-block">
              Aether<span className="text-indigo-600 dark:text-indigo-400">Flow</span>
            </span>
          </Link>
        </div>

        {/* Floating Tab Navigation */}
        <div className="bg-slate-200/50 dark:bg-slate-950/60 border border-slate-300/30 dark:border-white/5 rounded-full p-1 flex items-center relative">
          <AnimatePresence>
            {tabs.map((tab) => {
              const isActive = currentTab === tab.id;
              const isHovered = hoveredTab === tab.id;

              return (
                <Link
                  key={tab.id}
                  to={tab.path}
                  onMouseEnter={() => setHoveredTab(tab.id)}
                  onMouseLeave={() => setHoveredTab(null)}
                  className={`relative px-5 py-1.5 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-colors duration-300 outline-none select-none cursor-pointer ${isActive ? 'text-white dark:text-slate-950 z-10 font-semibold' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 z-10'
                    }`}
                >
                  {/* Hover background indicator */}
                  {isHovered && !isActive && (
                    <motion.div
                      layoutId="hover-pill"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-slate-900/5 dark:bg-white/5 rounded-full"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}

                  {/* Active background indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="active-pill"
                      className="absolute inset-0 bg-slate-900 dark:bg-white rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.15)] dark:shadow-[0_2px_8px_rgba(255,255,255,0.15)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}

                  {/* Tab text wrapper to prevent overlap */}
                  <span className="relative z-20">{tab.label}</span>
                </Link>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Right side Actions (Theme Toggle + Create Post) */}
        <div className="flex items-center space-x-3">
          {/* Theme Toggle Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleTheme}
            className="p-2 rounded-full border border-slate-200/50 dark:border-white/5 bg-slate-100/50 dark:bg-slate-950/40 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-500/20 shadow-sm cursor-pointer transition-all duration-300 flex items-center justify-center w-9 h-9 relative overflow-hidden"
            aria-label="Toggle Theme"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <motion.svg
                  key="sun"
                  initial={{ y: -20, opacity: 0, rotate: -90 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  exit={{ y: 20, opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.25 }}
                  className="w-4 h-4 text-amber-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.707.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.46 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                </motion.svg>
              ) : (
                <motion.svg
                  key="moon"
                  initial={{ y: -20, opacity: 0, rotate: 90 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  exit={{ y: 20, opacity: 0, rotate: -90 }}
                  transition={{ duration: 0.25 }}
                  className="w-4 h-4 text-indigo-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </motion.svg>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Share Art Button */}
          <button className="relative group overflow-hidden rounded-full p-[1px] focus:outline-none cursor-pointer flex-shrink-0">
            <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full animate-pulse group-hover:scale-105 transition-transform duration-300" />
            <span className="relative flex items-center space-x-1.5 px-4 py-1.5 rounded-full bg-slate-950 text-white text-xs font-semibold transition-colors duration-300 group-hover:bg-slate-900">
              <svg className="w-3.5 h-3.5 text-indigo-400 group-hover:text-indigo-300 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
              </svg>
              <span className="hidden md:inline-block">Share Art</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

