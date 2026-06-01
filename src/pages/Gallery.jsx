import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { api } from '../services/api';
import AlbumCard from '../components/AlbumCard';

export default function Gallery() {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchAlbums = async () => {
    try {
      setLoading(true);
      const data = await api.getAlbums();
      setAlbums(data);
      setError(null);
    } catch (err) {
      setError('Could not retrieve albums. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlbums();
  }, []);

  const filteredAlbums = albums.filter((album) => {
    const titleMatch = album.title.toLowerCase().includes(searchQuery.toLowerCase());
    const authorMatch = album.user?.name.toLowerCase().includes(searchQuery.toLowerCase());
    return titleMatch || authorMatch;
  });

  const getBentoSpan = (index) => {
    const patterns = [
      { span: 'md:col-span-2 md:row-span-2', type: 'large' },
      { span: 'md:col-span-1 md:row-span-1', type: 'small' },
      { span: 'md:col-span-1 md:row-span-2', type: 'tall' },
      { span: 'md:col-span-1 md:row-span-1', type: 'small' },
      { span: 'md:col-span-2 md:row-span-1', type: 'wide' },
      { span: 'md:col-span-1 md:row-span-1', type: 'small' },
      { span: 'md:col-span-1 md:row-span-1', type: 'small' },
    ];
    return patterns[index % patterns.length];
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
      <header className="mb-10 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-indigo-200 via-purple-300 to-pink-200 bg-clip-text text-transparent mb-3"
        >
          Shared Galleries
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-slate-400 text-sm sm:text-base max-w-lg mx-auto"
        >
          Browse beautiful collections, photos, and creative snapshots shared by our community.
        </motion.p>
      </header>

      {/* Search Filter */}
      {!loading && !error && albums.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto mb-10"
        >
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              type="text"
              placeholder="Search albums or creators..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-11 pr-4 py-3 rounded-2xl glass border border-slate-200/50 dark:border-white/5 text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all shadow-md"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-200 transition-colors"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </motion.div>
      )}

      {/* Main Grid Content */}
      {loading ? (
        <div className="flex flex-col justify-center items-center py-24 space-y-4">
          <div className="relative w-12 h-12">
            <div className="absolute inset-0 rounded-full border-4 border-indigo-500/20"></div>
            <div className="absolute inset-0 rounded-full border-4 border-t-indigo-500 animate-spin"></div>
          </div>
          <span className="text-slate-400 text-xs tracking-wider animate-pulse">
            Loading collections...
          </span>
        </div>
      ) : error ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass border-rose-500/20 p-8 rounded-2xl text-center max-w-lg mx-auto"
        >
          <svg className="w-12 h-12 text-rose-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2">Sync Error</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">{error}</p>
          <button
            onClick={fetchAlbums}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-indigo-600/20 transition-all cursor-pointer"
          >
            Retry Sync
          </button>
        </motion.div>
      ) : filteredAlbums.length === 0 ? (
        <div className="text-center py-20">
          <svg className="w-12 h-12 text-slate-400 dark:text-slate-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0a2 2 0 01-2 2H6a2 2 0 01-2-2m16 0V9a2 2 0 00-2-2H6a2 2 0 00-2 2v4.5m16 0h-1.5M10 16a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-300">No Albums Found</h3>
          <p className="text-xs text-slate-500 mt-1">Try refining your search query.</p>
        </div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 md:auto-rows-[190px] gap-6"
        >
          {filteredAlbums.map((album, index) => (
            <AlbumCard key={album.id} album={album} bento={getBentoSpan(index)} />
          ))}
        </motion.div>
      )}
    </div>
  );
}
