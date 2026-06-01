import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../services/api';
import PhotoModal from '../components/PhotoModal';


// Reusable PhotoCard subcomponent handling progressive blur loading and dynamic aspect ratios
function PhotoCard({ photo, onClick, variants }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const aspect = photo.aspectClass || 'aspect-square';

  return (
    <motion.div
      variants={variants}
      whileHover={{ scale: 1.025, y: -4 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      className={`break-inside-avoid mb-4 group relative ${aspect} w-full rounded-2xl overflow-hidden glass border border-slate-200/50 dark:border-white/5 shadow-md hover:shadow-xl hover:border-slate-300 dark:hover:border-white/10 transition-all duration-300 cursor-pointer`}
    >
      {/* Low-resolution thumbnail blurred preview as placeholder */}
      <img
        src={photo.thumbnailUrl}
        alt=""
        className={`absolute inset-0 w-full h-full object-cover blur-md scale-105 transition-opacity duration-500 pointer-events-none ${isLoaded ? 'opacity-0' : 'opacity-100'}`}
      />

      {/* High-resolution main image */}
      <img
        src={photo.url}
        alt={photo.title}
        onLoad={() => setIsLoaded(true)}
        className={`w-full h-full object-cover transition-all duration-[600ms] ease-out ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
        loading="lazy"
      />

      {/* Hover description layer */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-end">
        <span className="text-[9px] font-bold text-indigo-300 mb-1 uppercase tracking-wider">
          Photo #{photo.id}
        </span>
        <h4 className="text-xs font-semibold text-slate-100 capitalize line-clamp-2 leading-snug">
          {photo.title}
        </h4>
      </div>
    </motion.div>
  );
}

export default function AlbumDetails() {
  const { albumId } = useParams();
  const [album, setAlbum] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Track selected photo index instead of just the photo object to facilitate prev/next navigation
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);

  useEffect(() => {
    const fetchAlbumData = async () => {
      try {
        setLoading(true);
        // Fetch both album details and photos in parallel
        const [albumData, photosData] = await Promise.all([
          api.getAlbum(albumId),
          api.getAlbumPhotos(albumId),
        ]);
        
        // Transform the photos list to assign aspect ratios dynamically
        const enhancedPhotos = photosData.map((photo) => {
          const aspectIndex = photo.id % 4;
          const aspectConfig = [
            { ratio: 'aspect-[4/5]' },
            { ratio: 'aspect-[3/4]' },
            { ratio: 'aspect-square' },
            { ratio: 'aspect-[2/3]' }
          ][aspectIndex];

          return {
            ...photo,
            aspectClass: aspectConfig.ratio
          };
        });

        setAlbum(albumData);
        setPhotos(enhancedPhotos);
        setError(null);
      } catch (err) {
        setError('Could not retrieve album contents. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAlbumData();
  }, [albumId]);

  const handleNext = () => {
    if (selectedPhotoIndex === null || photos.length === 0) return;
    setSelectedPhotoIndex((prevIndex) => (prevIndex + 1) % photos.length);
  };

  const handlePrev = () => {
    if (selectedPhotoIndex === null || photos.length === 0) return;
    setSelectedPhotoIndex((prevIndex) => (prevIndex - 1 + photos.length) % photos.length);
  };

  const selectedPhoto = selectedPhotoIndex !== null ? photos[selectedPhotoIndex] : null;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.015,
      },
    },
  };

  const photoVariants = {
    hidden: { opacity: 0, scale: 0.94, y: 10 },
    show: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 120, damping: 18 } },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      {/* Back Button & Breadcrumbs */}
      <div className="mb-6">
        <Link
          to="/gallery"
          className="inline-flex items-center space-x-2 text-xs font-semibold text-indigo-500 dark:text-indigo-400 hover:text-indigo-650 dark:hover:text-indigo-300 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Back to Gallery</span>
        </Link>
      </div>

      {/* Main Content Area */}
      {loading ? (
        <div className="flex flex-col justify-center items-center py-24 space-y-4">
          <div className="relative w-12 h-12">
            <div className="absolute inset-0 rounded-full border-4 border-indigo-500/20"></div>
            <div className="absolute inset-0 rounded-full border-4 border-t-indigo-500 animate-spin"></div>
          </div>
          <span className="text-slate-500 dark:text-slate-400 text-xs tracking-wider animate-pulse">
            Loading photos...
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
          <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-indigo-600/20 transition-all cursor-pointer"
          >
            Retry Sync
          </button>
        </motion.div>
      ) : (
        <>
          {/* Header Info */}
          <header className="mb-10 border-b border-slate-200/50 dark:border-white/5 pb-8">
            <span className="text-[10px] font-bold tracking-wider text-indigo-600 dark:text-indigo-400 uppercase bg-indigo-500/10 px-2.5 py-1 rounded-full border border-indigo-500/20">
              Album Collection
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 dark:text-slate-100 mt-4 mb-2 capitalize leading-tight">
              {album?.title}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center">
              Curated by
              <span className="text-indigo-600 dark:text-indigo-300 font-semibold ml-1.5 mr-3">
                {album?.user?.name || 'Unknown User'}
              </span>
              •
              <span className="text-slate-450 dark:text-slate-500 ml-3 font-medium">
                {photos.length} photos
              </span>
            </p>
          </header>

          {/* Photo Grid - Pinterest Masonry Layout */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="columns-2 sm:columns-3 md:columns-4 lg:columns-5 gap-4"
          >
            {photos.map((photo, index) => (
              <PhotoCard
                key={photo.id}
                photo={photo}
                variants={photoVariants}
                onClick={() => setSelectedPhotoIndex(index)}
              />
            ))}
          </motion.div>
        </>
      )}

      {/* Modal for zoomed photo view with prev/next navigation callbacks */}
      <AnimatePresence>
        {selectedPhoto && (
          <PhotoModal
            photo={selectedPhoto}
            onClose={() => setSelectedPhotoIndex(null)}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
