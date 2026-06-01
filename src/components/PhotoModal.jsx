import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PhotoModal({ photo, onClose, onNext, onPrev }) {
  // Listen for keyboard navigation: Escape to close, ArrowLeft/ArrowRight to navigate
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && onPrev) {
        onPrev();
      } else if (e.key === 'ArrowRight' && onNext) {
        onNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    // Lock body scroll when modal is open to keep view aligned
    document.body.style.overflow = 'hidden';
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose, onNext, onPrev]);

  if (!photo) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4 sm:p-6"
    >
      <motion.div
        initial={{ scale: 0.96, y: 15 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, y: 15 }}
        transition={{ type: 'spring', damping: 26, stiffness: 320 }}
        onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking container contents
        className="relative max-w-4xl w-full glass rounded-3xl overflow-hidden shadow-2xl border border-slate-200/50 dark:border-white/10"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 flex items-center justify-center rounded-full bg-slate-950/40 hover:bg-slate-950/85 border border-white/10 text-slate-300 hover:text-white transition-all duration-200 cursor-pointer shadow-md"
          title="Close Modal (Esc)"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Modal content layout */}
        <div className="flex flex-col md:flex-row md:h-[500px]">
          
          {/* Image Box Container with Left/Right Navigation controls */}
          <div className="relative flex-1 bg-black/60 flex items-center justify-center overflow-hidden h-72 md:h-full group">
            
            {/* Prev Image Button Control */}
            {onPrev && (
              <button
                onClick={onPrev}
                className="absolute left-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-slate-950/40 hover:bg-slate-950/85 border border-white/10 text-slate-350 hover:text-white transition-all duration-200 cursor-pointer shadow-lg active:scale-95"
                title="Previous Photo (Left Arrow)"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}

            {/* Smooth transition for active photo inside modal */}
            <AnimatePresence mode="wait">
              <motion.img
                key={photo.id}
                src={photo.url}
                alt={photo.title}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22, ease: 'easeInOut' }}
                className="object-contain w-full h-full max-h-[260px] md:max-h-full select-none"
              />
            </AnimatePresence>

            {/* Next Image Button Control */}
            {onNext && (
              <button
                onClick={onNext}
                className="absolute right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-slate-950/40 hover:bg-slate-950/85 border border-white/10 text-slate-350 hover:text-white transition-all duration-200 cursor-pointer shadow-lg active:scale-95"
                title="Next Photo (Right Arrow)"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}
            
            {/* Visual shine overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none"></div>
          </div>

          {/* Description Sidebar Details */}
          <div className="w-full md:w-80 p-6 sm:p-8 flex flex-col justify-between bg-slate-50 dark:bg-slate-950/50 border-t md:border-t-0 md:border-l border-slate-200/50 dark:border-white/5">
            <div>
              <span className="text-[10px] font-bold tracking-wider text-indigo-600 dark:text-indigo-400 uppercase bg-indigo-500/10 px-2.5 py-1 rounded-full border border-indigo-500/20">
                Photo Details
              </span>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mt-4 mb-3 capitalize leading-snug">
                {photo.title}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                Photo ID: <span className="font-semibold text-slate-700 dark:text-slate-300">#{photo.id}</span>
                <br />
                Album ID: <span className="font-semibold text-slate-700 dark:text-slate-300">#{photo.albumId}</span>
              </p>
            </div>

            <div className="mt-8 md:mt-0 border-t border-slate-255 dark:border-white/5 pt-4 flex flex-col gap-2">
              <a
                href={photo.url}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-xs font-semibold rounded-xl text-center shadow-lg shadow-indigo-600/20 hover:shadow-indigo-500/35 transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                <span>Open Original Image</span>
              </a>
              <button
                onClick={onClose}
                className="w-full py-2.5 px-4 bg-slate-200/50 dark:bg-white/5 hover:bg-slate-300/60 dark:hover:bg-white/10 active:bg-slate-300/80 dark:active:bg-white/15 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl text-center border border-slate-300/30 dark:border-white/5 transition-all cursor-pointer"
              >
                Close View
              </button>
            </div>
          </div>
          
        </div>
      </motion.div>
    </motion.div>
  );
}
