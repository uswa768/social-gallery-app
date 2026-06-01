import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { api } from '../services/api';

export default function CommentSection({ postId }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const fetchComments = async () => {
      try {
        setLoading(true);
        const data = await api.getPostComments(postId);
        if (isMounted) {
          setComments(data);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setError('Failed to load comments');
          console.error(err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchComments();
    return () => {
      isMounted = false;
    };
  }, [postId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-6 space-x-2">
        <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
        <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full animate-bounce"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-xs text-rose-400 py-4 font-semibold tracking-wide">
        {error}
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 12 },
    show: { 
      opacity: 1, 
      scale: 1, 
      y: 0, 
      transition: { type: 'spring', stiffness: 280, damping: 22 } 
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-4"
    >
      <div className="flex items-center justify-between mb-4">
        <h5 className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
          Discussion ({comments.length})
        </h5>
        <div className="h-[1px] flex-1 bg-slate-200 dark:bg-white/5 ml-4" />
      </div>

      {comments.map((comment) => {
        const username = comment.email ? comment.email.split('@')[0].toLowerCase() : 'user';
        // Capitalize first name for cleaner look
        const firstName = comment.name ? comment.name.split(' ')[0] : 'Anonymous';
        const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=comment-${comment.id}`;

        return (
          <motion.div
            key={comment.id}
            variants={itemVariants}
            className="flex items-start space-x-3 group/comment"
          >
            {/* Small Avatar */}
            <div className="w-7 h-7 rounded-full border border-slate-200 dark:border-white/10 overflow-hidden bg-slate-100 dark:bg-slate-800 flex-shrink-0 mt-0.5 shadow-inner relative z-10 transition-transform duration-200 hover:scale-105 flex items-center justify-center">
              <img 
                src={avatarUrl} 
                alt="Commenter Avatar" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Message Bubble Style */}
            <div className="flex-1 bg-slate-100 dark:bg-slate-900/60 rounded-2xl rounded-tl-none p-3.5 border border-slate-200/50 dark:border-white/5 shadow-sm dark:shadow-md transition-all duration-300 hover:bg-slate-200/50 dark:hover:bg-slate-900/80 hover:border-slate-300 dark:hover:border-white/10 text-left">
              <div className="flex items-baseline justify-between gap-2 mb-1.5">
                <h6 className="text-xs font-bold text-slate-800 dark:text-slate-200 capitalize leading-none hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-150 cursor-pointer">
                  {firstName}
                </h6>
                <span className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold tracking-wide lowercase">
                  @{username}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                {comment.body}
              </p>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

