import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Calendar, Clock, MapPin, Loader2, Share2, Heart, Star, Film } from 'lucide-react';

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [movieRes, showsRes] = await Promise.all([
          api.get(`/movies/${id}`),
          api.get(`/shows/movie/${id}`)
        ]);
        setMovie(movieRes.data);
        
        // Group shows by theatre
        const grouped = showsRes.data.reduce((acc, show) => {
          if (!show.theatre) return acc;
          const theatreId = show.theatre.id;
          if (!acc[theatreId]) {
            acc[theatreId] = {
              name: show.theatre.name,
              location: show.theatre.location,
              shows: []
            };
          }
          acc[theatreId].shows.push(show);
          return acc;
        }, {});
        setShows(Object.values(grouped));
      } catch (error) {
        console.error('Error fetching movie data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const formatTime = (dateTimeString) => {
    try {
      const date = new Date(dateTimeString);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return dateTimeString;
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  if (!movie) return <div className="text-center text-2xl mt-20">Movie not found</div>;

  return (
    <div className="space-y-12 pb-20">
      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/60 to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-1/2 bg-slate-800 flex items-center justify-center text-slate-700">
          <Calendar className="w-32 h-32 opacity-10" />
        </div>
        
        <div className="relative z-20 p-8 md:p-16 max-w-2xl space-y-6">
          <div className="flex gap-2">
            {movie.genre && movie.genre.split(',').map(g => (
              <span key={g} className="px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded-full uppercase tracking-widest">{g.trim()}</span>
            ))}
          </div>
          <h1 className="text-5xl md:text-6xl font-black">{movie.title}</h1>
          <div className="flex items-center gap-6 text-slate-300">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              <span className="font-bold text-lg">4.8</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>{movie.duration} Minutes</span>
            </div>
          </div>
          <p className="text-slate-400 text-lg leading-relaxed">
            Experience the latest blockbuster in stunning 4K and Dolby Atmos. 
            Join the journey of characters that will stay with you forever.
          </p>
          <div className="flex gap-4 pt-4">
            <button className="p-3 glass rounded-xl hover:text-primary transition-colors">
              <Share2 className="w-6 h-6" />
            </button>
            <button className="p-3 glass rounded-xl hover:text-red-500 transition-colors">
              <Heart className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Show Selection */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold">Select Theatre & Time</h2>
            <div className="flex gap-2">
              <button className="px-4 py-2 primary-gradient rounded-xl font-bold">Today</button>
              <button className="px-4 py-2 glass rounded-xl font-bold text-slate-500 hover:text-white transition-colors">Tomorrow</button>
            </div>
          </div>

          {shows.length > 0 ? (
            <div className="space-y-6">
              {shows.map((theatre, idx) => (
                <div key={idx} className="glass p-6 rounded-2xl border-slate-800">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-secondary/20 rounded-xl">
                        <MapPin className="w-6 h-6 text-secondary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">{theatre.name}</h3>
                        <p className="text-slate-500 text-sm">{theatre.location}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    {theatre.shows.map((show) => (
                      <button
                        key={show.id}
                        onClick={() => navigate(`/book/${show.id}`)}
                        className="group relative px-6 py-4 bg-slate-900 border border-slate-800 rounded-2xl hover:border-primary/50 transition-all overflow-hidden flex items-center gap-6"
                      >
                        <div className="relative z-10 text-left">
                          <div className="font-mono text-2xl font-black">{formatTime(show.startTime)}</div>
                          <div className="text-xs font-bold text-primary group-hover:text-primary-light transition-colors uppercase tracking-widest">₹{show.price}</div>
                        </div>
                        <div className="relative z-10 py-2 px-4 bg-primary/10 text-primary text-xs font-black rounded-lg group-hover:bg-primary group-hover:text-white transition-all uppercase tracking-tighter">
                          Book Now
                        </div>
                        <div className="absolute inset-x-0 bottom-0 h-0 group-hover:h-1 bg-primary transition-all duration-300" />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass p-12 rounded-3xl text-center border-dashed border-slate-800">
              <Clock className="w-12 h-12 text-slate-700 mx-auto mb-4" />
              <h3 className="text-xl font-bold">No shows available</h3>
              <p className="text-slate-500">Check back later for new showtimes.</p>
            </div>
          )}
        </div>

        {/* Sidebar Info */}
        <div className="space-y-8">
          <div className="glass p-8 rounded-3xl space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
               <Film className="w-5 h-5 text-primary" />
               About Movie
            </h3>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Release Date</span>
                <span>{movie.releaseDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Duration</span>
                <span>{movie.duration}m</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Language</span>
                <span>English (2D)</span>
              </div>
            </div>
          </div>
          
          <div className="primary-gradient p-8 rounded-3xl shadow-xl shadow-red-900/10">
            <h3 className="text-xl font-bold mb-4">Summer Special!</h3>
            <p className="text-white/80 leading-relaxed mb-6">
              Use code <span className="font-mono font-bold bg-white/20 px-2 py-1 rounded">CINE20</span> to get flat 20% off on your first booking this summer.
            </p>
            <button className="w-full bg-white text-primary font-bold py-3 rounded-xl hover:bg-slate-100 transition-colors">
              Claim Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
