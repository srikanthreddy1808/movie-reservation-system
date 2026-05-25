import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Film, Calendar, Star, Loader2, Search } from 'lucide-react';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const response = await api.get('/movies');
      setMovies(response.data);
    } catch (error) {
      console.error('Error fetching movies', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredMovies = movies.filter(movie => 
    movie.title.toLowerCase().includes(search.toLowerCase()) ||
    movie.genre.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* Search Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold mb-2">Explore Movies</h1>
          <p className="text-slate-400 text-lg">Book tickets for your favorite films in seconds.</p>
        </div>
        <div className="relative max-w-md w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search movies or genres..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
          />
        </div>
      </div>

      {/* Movie Grid */}
      {filteredMovies.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredMovies.map((movie) => (
            <div 
              key={movie.id}
              onClick={() => navigate(`/movie/${movie.id}`)}
              className="group cursor-pointer bg-slate-900/50 rounded-2xl overflow-hidden border border-slate-800 hover:border-primary/50 transition-all hover:scale-[1.02] duration-300"
            >
              <div className="relative aspect-[2/3] overflow-hidden">
                 {/* Placeholder for movie image since we don't have URLs in DB yet */}
                <div className="w-full h-full bg-slate-800 flex items-center justify-center text-slate-600">
                  <Film className="w-16 h-16" />
                </div>
                <div className="absolute top-4 right-4 glass px-2 py-1 rounded-lg flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-xs font-bold">4.5</span>
                </div>
              </div>
              <div className="p-6">
                <div className="text-xs font-bold text-primary mb-2 uppercase tracking-wider">{movie.genre}</div>
                <h3 className="text-xl font-bold mb-2 truncate group-hover:text-primary transition-colors">{movie.title}</h3>
                <div className="flex items-center gap-4 text-slate-400 text-sm">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{movie.releaseDate}</span>
                  </div>
                  <span>•</span>
                  <span>{movie.duration}m</span>
                </div>
                <button className="w-full mt-6 py-2 primary-gradient rounded-lg font-bold opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-slate-900/30 rounded-3xl border border-dashed border-slate-800">
          <Film className="w-16 h-16 text-slate-700 mx-auto mb-4" />
          <h3 className="text-2xl font-bold">No movies found</h3>
          <p className="text-slate-500 mt-2">Try searching for something else.</p>
        </div>
      )}
    </div>
  );
};

export default Home;
