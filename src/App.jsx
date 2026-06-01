import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Feed from './pages/Feed';
import Gallery from './pages/Gallery';
import AlbumDetails from './pages/AlbumDetails';

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans bg-[var(--bg-color)] text-[var(--text-color)] transition-colors duration-500">
        {/* Navigation */}
        <Navbar theme={theme} toggleTheme={toggleTheme} />

        {/* Main Content Area */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Feed />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/gallery/:albumId" element={<AlbumDetails />} />
            {/* Fallback route */}
            <Route path="*" element={
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <h2 className="text-2xl font-bold mb-2">404 - Not Found</h2>
                <p className="text-slate-400 text-sm mb-6">The page you are looking for does not exist.</p>
                <Link to="/" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-indigo-600/20 transition-all">
                  Return Home
                </Link>
              </div>
            } />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="border-t border-white/5 py-8 text-center text-xs text-slate-500 bg-black/10 mt-12 transition-colors duration-500">
          <div className="max-w-7xl mx-auto px-4">
            <p>&copy; {new Date().getFullYear()} AetherFlow. Designed for visual clarity and performance.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
