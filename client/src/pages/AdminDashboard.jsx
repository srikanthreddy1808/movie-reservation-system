import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Plus, Trash2, Film, Clock, MapPin, Loader2, Save, X } from 'lucide-react';

const AdminDashboard = () => {
  const [movies, setMovies] = useState([]);
  const [shows, setShows] = useState([]);
  const [theatres, setTheatres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('movie'); // 'movie' or 'show'

  const [newMovie, setNewMovie] = useState({ title: '', genre: '', duration: '', releaseDate: '' });
  const [newShow, setNewShow] = useState({ movieId: '', theatreId: '', showTime: '', ticketPrice: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [movieRes, showsRes, theatresRes] = await Promise.all([
        api.get('/movies'),
        api.get('/shows'),
        api.get('/theatres')
      ]);
      setMovies(movieRes.data);
      setShows(showsRes.data);
      setTheatres(theatresRes.data);
    } catch (error) {
      console.error('Error fetching admin data', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddMovie = async (e) => {
    e.preventDefault();
    try {
      await api.post('/movies', newMovie);
      fetchData();
      setShowModal(false);
      setNewMovie({ title: '', genre: '', duration: '', releaseDate: '' });
    } catch (err) {
      alert('Failed to add movie');
    }
  };

  const handleAddShow = async (e) => {
    e.preventDefault();
    try {
      await api.post('/shows', {
        ...newShow,
        movie: { id: parseInt(newShow.movieId) },
        theatre: { id: parseInt(newShow.theatreId) }
      });
      fetchData();
      setShowModal(false);
      setNewShow({ movieId: '', theatreId: '', showTime: '', ticketPrice: '' });
    } catch (err) {
      alert('Failed to add show');
    }
  };

  const handleDeleteMovie = async (id) => {
    if (window.confirm('Are you sure? This will delete all related shows as well.')) {
      try {
        await api.delete(`/movies/${id}`);
        fetchData();
      } catch (err) {
        alert('Failed to delete movie');
      }
    }
  };

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <Loader2 className="w-12 h-12 text-primary animate-spin" />
    </div>
  );

  return (
    <div className="space-y-12 pb-20">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-black">Admin Dashboard</h1>
          <p className="text-slate-500">Manage your movie catalog and show schedules.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => { setModalType('movie'); setShowModal(true); }}
            className="flex items-center gap-2 px-6 py-3 bg-primary rounded-xl font-bold hover:scale-105 transition-all"
          >
            <Plus className="w-5 h-5" /> Add Movie
          </button>
          <button 
            onClick={() => { setModalType('show'); setShowModal(true); }}
            className="flex items-center gap-2 px-6 py-3 bg-secondary rounded-xl font-bold hover:scale-105 transition-all"
          >
            <Plus className="w-5 h-5" /> Add Show
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Movies List */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Film className="w-6 h-6 text-primary" /> Movies
          </h2>
          <div className="glass rounded-3xl overflow-hidden border-slate-800">
            <table className="w-full text-left">
              <thead className="bg-slate-900/50 border-b border-slate-800">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Title</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {movies.map((movie) => (
                  <tr key={movie.id} className="hover:bg-slate-900/30 transition-colors group">
                    <td className="px-6 py-4">
                      <p className="font-bold">{movie.title}</p>
                      <p className="text-xs text-slate-500">{movie.genre}</p>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => handleDeleteMovie(movie.id)}
                        className="p-2 text-slate-500 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Shows List */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Clock className="w-6 h-6 text-secondary" /> Showtimes
          </h2>
          <div className="glass rounded-3xl overflow-hidden border-slate-800">
            <table className="w-full text-left">
              <thead className="bg-slate-900/50 border-b border-slate-800">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Show</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Ticket</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {shows.map((show) => (
                  <tr key={show.id} className="hover:bg-slate-900/30 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-bold">{show.movie.title}</p>
                      <p className="text-xs text-slate-500">{show.theatre.name} • {show.showTime}</p>
                    </td>
                    <td className="px-6 py-4 text-right font-mono font-bold text-primary">
                      ₹{show.ticketPrice}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-sm">
          <div className="glass w-full max-w-lg p-8 rounded-3xl border-slate-700 shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-6 right-6 text-slate-500 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
            <h3 className="text-2xl font-black mb-8">Add New {modalType === 'movie' ? 'Movie' : 'Show'}</h3>
            
            {modalType === 'movie' ? (
              <form onSubmit={handleAddMovie} className="space-y-4">
                <input
                  placeholder="Movie Title"
                  value={newMovie.title}
                  onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <input
                  placeholder="Genre (e.g. Action, Sci-Fi)"
                  value={newMovie.genre}
                  onChange={(e) => setNewMovie({ ...newMovie, genre: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    placeholder="Duration (mins)"
                    type="number"
                    value={newMovie.duration}
                    onChange={(e) => setNewMovie({ ...newMovie, duration: e.target.value })}
                    className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                  <input
                    type="date"
                    value={newMovie.releaseDate}
                    onChange={(e) => setNewMovie({ ...newMovie, releaseDate: e.target.value })}
                    className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <button type="submit" className="w-full primary-gradient py-4 rounded-xl font-bold flex items-center justify-center gap-2">
                  <Save className="w-5 h-5" /> Save Movie
                </button>
              </form>
            ) : (
              <form onSubmit={handleAddShow} className="space-y-4">
                <select
                  value={newShow.movieId}
                  onChange={(e) => setNewShow({ ...newShow, movieId: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary appearance-none"
                  required
                >
                  <option value="">Select Movie</option>
                  {movies.map(m => <option key={m.id} value={m.id}>{m.title}</option>)}
                </select>
                <select
                  value={newShow.theatreId}
                  onChange={(e) => setNewShow({ ...newShow, theatreId: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary appearance-none"
                  required
                >
                  <option value="">Select Theatre</option>
                  {theatres.map(t => <option key={t.id} value={t.id}>{t.name} ({t.location})</option>)}
                </select>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    placeholder="Show Time (e.g. 10:30 PM)"
                    value={newShow.showTime}
                    onChange={(e) => setNewShow({ ...newShow, showTime: e.target.value })}
                    className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                  <input
                    placeholder="Price (₹)"
                    type="number"
                    value={newShow.ticketPrice}
                    onChange={(e) => setNewShow({ ...newShow, ticketPrice: e.target.value })}
                    className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <button type="submit" className="w-full bg-secondary py-4 rounded-xl font-bold flex items-center justify-center gap-2">
                  <Save className="w-5 h-5" /> Save Showtime
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
