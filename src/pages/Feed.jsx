import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../services/api';
import PostCard from '../components/PostCard';
import LoadMoreButton from '../components/LoadMoreButton';

const trendingTopics = [
  { id: 1, tag: '#AIArtRevolution', posts: '12.4k posts', category: 'Technology' },
  { id: 2, tag: '#ReactJS', posts: '8.2k posts', category: 'Software' },
  { id: 3, tag: '#ThreadsGallery', posts: '5.1k posts', category: 'Design' },
  { id: 4, tag: '#Glassmorphism', posts: '3.8k posts', category: 'Creative' },
  { id: 5, tag: '#UXDesign', posts: '2.9k posts', category: 'Product' }
];

const communities = [
  { id: 1, name: 'c/DesignInspiration', members: '54k members', avatar: '🎨' },
  { id: 2, name: 'c/ReactDevelopers', members: '128k members', avatar: '⚛️' },
  { id: 3, name: 'c/CreativeCoding', members: '18k members', avatar: '💻' }
];

const activities = [
  { id: 1, user: 'alex_draws', action: 'liked a photo', time: '2m ago' },
  { id: 2, user: 'jessica_code', action: 'commented on a post', time: '10m ago' },
  { id: 3, user: 'pixel_art', action: 'joined a community', time: '45m ago' }
];

const popularTags = ['reactjs', 'tailwindcss', 'framer-motion', 'uxdesign', 'glassmorphism', 'web3', 'designsystem', 'javascript'];

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const postsPerPage = 10;

  const fetchPosts = async (pageNumber, isInitial = false) => {
    try {
      if (isInitial) setInitialLoading(true);
      else setLoading(true);

      const data = await api.getPosts(pageNumber, postsPerPage);

      if (data.length < postsPerPage) {
        setHasMore(false);
      }

      setPosts((prevPosts) => {
        const existingIds = new Set(prevPosts.map(p => p.id));
        const uniqueNewPosts = data.filter(p => !existingIds.has(p.id));
        return [...prevPosts, ...uniqueNewPosts];
      });

      setError(null);
    } catch (err) {
      setError('Could not retrieve posts. Please try again.');
      console.error(err);
    } finally {
      setInitialLoading(false);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts(1, true);
  }, []);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchPosts(nextPage, false);
  };

  const listContainerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <div className="relative min-h-screen py-6 overflow-hidden">
      {/* Premium Glow Blobs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-indigo-600/10 blur-[130px] pointer-events-none animate-pulse duration-[8s]" />
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none animate-pulse duration-[10s]" />
      <div className="absolute top-2/3 left-10 w-[300px] h-[300px] rounded-full bg-pink-500/5 blur-[110px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 space-y-6">
            {/* Trending Topics Card */}
            <div className="glass rounded-3xl p-5 border border-slate-200/50 dark:border-white/5 space-y-4">
              <h3 className="text-sm font-bold tracking-tight text-slate-800 dark:text-slate-200">Trending Now</h3>
              <div className="space-y-3.5">
                {trendingTopics.map((topic) => (
                  <div key={topic.id} className="group cursor-pointer flex flex-col p-2.5 rounded-xl hover:bg-slate-500/5 transition-all duration-200">
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest leading-none mb-1">{topic.category}</span>
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{topic.tag}</span>
                    <span className="text-[10px] text-slate-400 mt-0.5">{topic.posts}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Suggested Communities Card */}
            <div className="glass rounded-3xl p-5 border border-slate-200/50 dark:border-white/5 space-y-4">
              <h3 className="text-sm font-bold tracking-tight text-slate-800 dark:text-slate-200">Suggested Communities</h3>
              <div className="space-y-3">
                {communities.map((community) => (
                  <div key={community.id} className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-500/5 transition-all duration-200">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/10 dark:bg-indigo-500/20 border border-indigo-500/10 flex items-center justify-center text-sm shadow-sm flex-shrink-0">
                        {community.avatar}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-indigo-500 cursor-pointer">{community.name}</span>
                        <span className="text-[10px] text-slate-400">{community.members}</span>
                      </div>
                    </div>
                    <button className="px-3 py-1 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-bold hover:opacity-90 active:scale-95 transition-all cursor-pointer">
                      Join
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Center Column */}
          <main className="col-span-1 lg:col-span-6 space-y-6">
            {/* Small Header for Feed Context */}
            <div className="flex items-center justify-between mb-2 pb-3 border-b border-slate-200/50 dark:border-white/5">
              <h2 className="text-lg font-bold tracking-tight text-slate-800 dark:text-white">Home Feed</h2>
              <div className="flex space-x-2">
                <button className="px-3 py-1 text-xs font-semibold rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/25">
                  Latest
                </button>
                <button className="px-3 py-1 text-xs font-semibold rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-500/5 transition-colors">
                  Popular
                </button>
              </div>
            </div>

            {initialLoading ? (
              <div className="flex flex-col justify-center items-center py-28 space-y-4">
                <div className="relative w-12 h-12">
                  <div className="absolute inset-0 rounded-full border-4 border-indigo-500/10"></div>
                  <div className="absolute inset-0 rounded-full border-4 border-t-indigo-500 animate-spin"></div>
                </div>
                <span className="text-slate-400 text-xs font-semibold tracking-widest animate-pulse uppercase">
                  Loading Feed...
                </span>
              </div>
            ) : error ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass border-rose-500/20 p-8 rounded-3xl text-center shadow-xl"
              >
                <svg className="w-12 h-12 text-rose-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2">Sync Error</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">{error}</p>
                <button
                  onClick={() => fetchPosts(1, true)}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl text-xs font-bold shadow-lg shadow-indigo-600/35 transition-all cursor-pointer"
                >
                  Retry Sync
                </button>
              </motion.div>
            ) : (
              <>
                <motion.div
                  variants={listContainerVariants}
                  initial="hidden"
                  animate="show"
                  className="space-y-6"
                >
                  <AnimatePresence mode="popLayout">
                    {posts.map((post) => (
                      <PostCard key={post.id} post={post} />
                    ))}
                  </AnimatePresence>
                </motion.div>

                <LoadMoreButton
                  onClick={handleLoadMore}
                  loading={loading}
                  disabled={!hasMore}
                />

                {!hasMore && posts.length > 0 && (
                  <p className="text-center text-xs text-slate-500 mt-12 mb-4 font-medium tracking-wide">
                    You're all caught up! That's all the posts for now.
                  </p>
                )}
              </>
            )}
          </main>

          {/* Right Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 space-y-6">
            {/* Recent Activity Card */}
            <div className="glass rounded-3xl p-5 border border-slate-200/50 dark:border-white/5 space-y-4">
              <h3 className="text-sm font-bold tracking-tight text-slate-800 dark:text-slate-200">Recent Activity</h3>
              <div className="space-y-3.5">
                {activities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-2.5 p-2 rounded-xl hover:bg-slate-500/5 transition-all duration-200">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-[10px] text-white font-bold flex-shrink-0">
                      {activity.user[0].toUpperCase()}
                    </div>
                    <div className="flex flex-col flex-grow">
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-tight">
                        <span className="font-bold text-slate-700 dark:text-slate-200 hover:text-indigo-500 cursor-pointer">@{activity.user}</span> {activity.action}
                      </p>
                      <span className="text-[9px] text-slate-400 mt-1">{activity.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Popular Tags Card */}
            <div className="glass rounded-3xl p-5 border border-slate-200/50 dark:border-white/5 space-y-4">
              <h3 className="text-sm font-bold tracking-tight text-slate-800 dark:text-slate-200">Popular Tags</h3>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {popularTags.map((tag) => (
                  <span key={tag} className="text-[10px] font-semibold bg-slate-100 dark:bg-white/5 hover:bg-indigo-500/10 hover:text-indigo-600 dark:hover:text-indigo-400 text-slate-600 dark:text-slate-400 px-2.5 py-1 rounded-full border border-slate-200/50 dark:border-white/5 cursor-pointer transition-all duration-200">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
