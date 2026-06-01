import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function AlbumCard({ album, bento }) {
  const { span = '', type = 'small' } = bento || {};
  const coverUrl = album.photos?.[0]?.thumbnailUrl || 'https://placehold.co/600/92c952/ffffff';
  const photoCount = album.photos?.length || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, scale: 1.015 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative flex flex-col justify-end overflow-hidden rounded-3xl glass border border-slate-200/50 dark:border-white/5 shadow-lg hover:shadow-2xl hover:border-slate-300 dark:hover:border-white/10 transition-all duration-300 ${span} w-full min-h-[220px] md:min-h-0`}
    >
      <Link to={`/gallery/${album.id}`} className="absolute inset-0 z-0">
        {/* Cover Image */}
        <img
          src={coverUrl}
          alt={album.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[600ms] ease-out"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-slate-950/5 group-hover:via-slate-950/50 transition-colors duration-300 z-10" />
      </Link>

      {/* Info Content Overlay */}
      <div className="relative z-20 p-5 sm:p-6 w-full flex flex-col justify-between h-full pointer-events-none">
        {/* Top bar (Badge) */}
        <div className="flex justify-between items-start w-full">
          <span className="text-[9px] font-bold uppercase tracking-wider text-indigo-200 bg-indigo-600/30 backdrop-blur-md px-2.5 py-1 rounded-full border border-indigo-400/20">
            Album #{album.id}
          </span>
          <span className="text-[10px] font-bold text-white bg-slate-900/40 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 flex items-center gap-1">
            <svg className="w-3 h-3 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {photoCount}
          </span>
        </div>

        {/* Bottom Details based on Bento Card type */}
        <div className="mt-auto pt-4">
          {type === 'large' ? (
            <div className="space-y-2 text-left">
              <span className="text-[10px] font-semibold text-slate-400">Curated Collection</span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white capitalize leading-tight tracking-tight drop-shadow-md group-hover:text-indigo-200 transition-colors">
                {album.title}
              </h3>
              <div className="flex items-center space-x-2 pt-2 border-t border-white/10">
                <div className="w-6 h-6 rounded-full bg-white/10 border border-white/20 flex items-center justify-center font-bold text-[10px] text-white">
                  {album.user?.name ? album.user.name[0] : 'U'}
                </div>
                <span className="text-xs text-slate-300 font-medium">
                  By {album.user?.name || 'Unknown Creator'}
                </span>
              </div>
            </div>
          ) : type === 'wide' ? (
            <div className="flex items-end justify-between w-full text-left gap-4">
              <div className="max-w-[70%]">
                <span className="text-[9px] font-semibold text-slate-400">Featured Album</span>
                <h3 className="text-base sm:text-lg font-bold text-white capitalize leading-tight truncate group-hover:text-indigo-200 transition-colors">
                  {album.title}
                </h3>
              </div>
              <span className="text-xs font-semibold text-indigo-300 flex items-center shrink-0">
                View Collection
                <svg className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </div>
          ) : type === 'tall' ? (
            <div className="space-y-1.5 text-left">
              <span className="text-[9px] font-semibold text-slate-400">Visual Series</span>
              <h3 className="text-base sm:text-lg font-bold text-white capitalize leading-tight group-hover:text-indigo-200 transition-colors">
                {album.title}
              </h3>
              <p className="text-[11px] text-slate-400 truncate">
                by {album.user?.name || 'Anonymous'}
              </p>
            </div>
          ) : (
            // Small Card
            <div className="text-left">
              <h3 className="text-sm font-bold text-white capitalize leading-tight line-clamp-2 group-hover:text-indigo-200 transition-colors">
                {album.title}
              </h3>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
