import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 pt-20">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-8">
        {children}
      </main>
      <footer className="py-12 mt-20 border-t border-slate-900 bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-6 text-center text-slate-500">
          <p>© 2026 CineReserve. Developed with ❤️ for Movie Lovers.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
