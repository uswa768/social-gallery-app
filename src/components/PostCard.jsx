import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CommentSection from './CommentSection';


export default function PostCard({ post }) {
  const [showComments, setShowComments] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState((post.id * 7) % 83 + 12);
  const [bookmarked, setBookmarked] = useState(false);
  const [bookmarkCount, setBookmarkCount] = useState((post.id * 2) % 19 + 2);
  const [copied, setCopied] = useState(false);

  // Generate realistic relative time text
  const hoursAgo = (post.id * 3) % 22 + 2;
  const timeText = `${hoursAgo}h ago`;

  // Total comments placeholder count for the badge
  const commentCount = (post.id * 3) % 8 + 3;

  // Dicebear avatar with seed linked to user id (or post id as fallback)
  const userId = post.user?.id || (post.id % 10) + 1;
  const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=user-${userId}`;


  const handleLike = () => {
    if (liked) {
      setLiked(false);
      setLikeCount(prev => prev - 1);
    } else {
      setLiked(true);
      setLikeCount(prev => prev + 1);
    }
  };

  const handleShare = () => {
    const postUrl = `${window.location.origin}/posts/${post.id}`;
    navigator.clipboard.writeText(postUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <motion.article 
      layout="position"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ type: 'spring', stiffness: 260, damping: 25 }}
      className="glass gradient-border-card rounded-3xl p-5 sm:p-6 shadow-[var(--card-shadow)] hover:shadow-[0_20px_50px_var(--accent-glow)] transition-all duration-300 ease-out relative group"
    >
      {/* Decorative vertical line connecting avatar to comments (Threads style) */}
      {showComments && (
        <div className="absolute left-10 top-20 bottom-16 w-[1.5px] bg-slate-200 dark:bg-slate-800/80 rounded-full hidden sm:block pointer-events-none" />
      )}

      {/* Header section (Reddit + Threads style) */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3.5">
          <div className="w-10 h-10 rounded-full border border-slate-200 dark:border-white/10 overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-inner flex-shrink-0 flex items-center justify-center">
            <img 
              src={avatarUrl} 
              alt={post.user?.name || 'User'} 
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-250 cursor-pointer">
              {post.user?.name || 'Anonymous User'}
            </span>
            <span className="text-[11px] text-slate-400 dark:text-slate-500 font-medium leading-none mt-0.5">
              @{post.user?.username || 'anonymous'}
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-2.5">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold bg-slate-100 dark:bg-white/5 px-2.5 py-1 rounded-full border border-slate-200/50 dark:border-white/5">
            {timeText}
          </span>
          <button className="text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 transition-colors p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM18 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Main post contents */}
      <div className="mb-4 pl-0 sm:pl-[54px]">
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2 capitalize tracking-tight leading-snug hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer transition-colors duration-200">
          {post.title}
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-line font-normal">
          {post.body}
        </p>
      </div>


      {/* Actions group */}
      <div className="flex items-center border-t border-slate-100 dark:border-white/5 pt-4 pl-0 sm:pl-[54px] justify-between">
        <div className="flex items-center space-x-3 sm:space-x-4 text-slate-500 dark:text-slate-400">
          {/* Like button */}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleLike}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full border transition-all duration-300 cursor-pointer text-xs font-semibold ${
              liked 
                ? 'bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400 shadow-md shadow-rose-500/5' 
                : 'border-slate-200/60 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <svg 
              className={`w-4 h-4 transition-transform duration-300 ${liked ? 'fill-current scale-110' : 'fill-none'}`} 
              stroke="currentColor" 
              strokeWidth="2.2" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
            <span>{likeCount}</span>
          </motion.button>

          {/* Comment button */}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowComments(!showComments)}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full border transition-all duration-300 cursor-pointer text-xs font-semibold ${
              showComments 
                ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-600 dark:text-indigo-400 shadow-md shadow-indigo-500/5' 
                : 'border-slate-200/60 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.92 1.786c-.085.12-.045.285.087.35.115.057.257.012.339-.094a8.51 8.51 0 001.76-2.585c.185-.43.586-.713 1.05-.713.43 0 .848.09 1.25.267A8.91 8.91 0 0012 20.25z" />
            </svg>
            <span>{commentCount}</span>
          </motion.button>

          {/* Share button */}
          <div className="relative">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleShare}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-slate-200/60 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-slate-200 transition-all duration-300 cursor-pointer text-xs font-semibold"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186l5.302-3.111m-5.302 5.297l5.302 3.111m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" />
              </svg>
              <span>Share</span>
            </motion.button>

            {/* Share Tooltip */}
            <AnimatePresence>
              {copied && (
                <motion.span 
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: -32, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.9 }}
                  className="absolute left-1/2 -translate-x-1/2 px-2 py-1 rounded bg-indigo-600 text-white text-[10px] font-bold shadow-lg pointer-events-none whitespace-nowrap z-30"
                >
                  Link Copied!
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Bookmark button */}
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => {
            setBookmarked(!bookmarked);
            setBookmarkCount(prev => bookmarked ? prev - 1 : prev + 1);
          }}
          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full border transition-all duration-300 cursor-pointer text-xs font-semibold ${
            bookmarked 
              ? 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-500 shadow-md shadow-amber-500/5' 
              : 'border-slate-200/60 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <svg 
            className={`w-4 h-4 transition-transform duration-300 ${bookmarked ? 'fill-current scale-110' : 'fill-none'}`} 
            stroke="currentColor" 
            strokeWidth="2.2" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.022H6.407a1.815 1.815 0 00-1.815 1.815v14.938a.726.726 0 001.178.572l5.83-4.664a.726.726 0 01.9 0l5.83 4.664a.726.726 0 001.178-.572V4.837a1.815 1.815 0 00-1.815-1.815z" />
          </svg>
          <span>{bookmarkCount}</span>
        </motion.button>
      </div>

      {/* Accordion for comments with Framer Motion */}
      <AnimatePresence initial={false}>
        {showComments && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="overflow-hidden"
          >
            <div className="border-t border-slate-100 dark:border-white/5 mt-5 pt-5 pl-0 sm:pl-[54px]">
              <CommentSection postId={post.id} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

