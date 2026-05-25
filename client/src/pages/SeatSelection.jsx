import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Armchair, Loader2, AlertCircle, ShoppingBag } from 'lucide-react';

const SeatSelection = () => {
  const { showId } = useParams();
  const [show, setShow] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchShow = async () => {
      try {
        const response = await api.get(`/shows/${showId}`);
        setShow(response.data);
      } catch (err) {
        console.error('Error fetching show', err);
      } finally {
        setLoading(false);
      }
    };
    fetchShow();
  }, [showId]);

  const formatTime = (dateTimeString) => {
    try {
      const date = new Date(dateTimeString);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return dateTimeString;
    }
  };

  // Mock seat layout (8 rows, 10 columns)
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const cols = Array.from({ length: 10 }, (_, i) => i + 1);

  const toggleSeat = (seat) => {
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seat));
    } else if (selectedSeats.length < 10) {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const handleBooking = async () => {
    if (selectedSeats.length === 0) return;
    setBooking(true);
    setError('');
    try {
      await api.post('/bookings/book', {
        showId: parseInt(showId),
        seats: selectedSeats.join(','),
        bookingDate: new Date().toISOString().split('T')[0]
      });
      navigate('/history', { state: { success: true } });
    } catch (err) {
      setError(err.response?.data || 'Booking failed. Some seats might be taken.');
    } finally {
      setBooking(false);
    }
  };

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <Loader2 className="w-12 h-12 text-primary animate-spin" />
    </div>
  );

  if (!show) return <div className="text-center mt-20">Show data not available</div>;

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      {/* Header Info */}
      <div className="glass p-8 rounded-3xl flex flex-col md:flex-row justify-between gap-6 border-slate-800">
        <div>
          <h1 className="text-3xl font-black mb-2">{show.movie?.title}</h1>
          <p className="text-slate-400 flex items-center gap-2">
            <span className="font-bold text-slate-300">{show.theatre?.name}</span>
            <span>•</span>
            <span>{formatTime(show.startTime)}</span>
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-slate-500 text-sm uppercase tracking-widest font-bold">Total Price</p>
            <p className="text-3xl font-black text-primary">₹{selectedSeats.length * show.price}</p>
          </div>
          <button 
            onClick={handleBooking}
            disabled={selectedSeats.length === 0 || booking}
            className="px-8 py-4 primary-gradient rounded-2xl font-bold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-red-500/20 transition-all"
          >
            {booking ? <Loader2 className="w-5 h-5 animate-spin" /> : <ShoppingBag className="w-5 h-5" />}
            Book Tickets ({selectedSeats.length})
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500 text-red-500 p-4 rounded-xl flex items-center gap-3">
          <AlertCircle className="w-6 h-6" />
          <span className="font-medium">{error}</span>
        </div>
      )}

      {/* Screen & Grid */}
      <div className="space-y-16 py-10">
        <div className="relative">
          <div className="w-full h-2 bg-slate-800 rounded-full shadow-[0_10px_30px_rgba(59,130,246,0.3)]" />
          <p className="text-center text-xs text-slate-600 mt-4 uppercase tracking-[0.5em] font-bold">Cinema Screen</p>
        </div>

        <div className="flex flex-col items-center gap-4">
          {rows.map(row => (
            <div key={row} className="flex gap-4 items-center">
              <span className="w-6 text-slate-700 font-bold text-sm">{row}</span>
              <div className="flex gap-2">
                {cols.map(col => {
                  const seatId = `${row}${col}`;
                  const isSelected = selectedSeats.includes(seatId);
                  return (
                    <button
                      key={seatId}
                      onClick={() => toggleSeat(seatId)}
                      className={`
                        w-8 h-8 rounded-md flex items-center justify-center transition-all
                        ${isSelected 
                          ? 'bg-primary text-white scale-110 shadow-lg shadow-red-500/50' 
                          : 'bg-slate-900 border border-slate-700 text-slate-500 hover:border-primary/50'}
                      `}
                      title={seatId}
                    >
                      <Armchair className="w-5 h-5" />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-8 text-sm">
          <div className="flex items-center gap-2 text-slate-500">
            <div className="w-6 h-6 bg-slate-900 border border-slate-700 rounded-md" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <div className="w-6 h-6 bg-primary rounded-md" />
            <span>Selected</span>
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <div className="w-6 h-6 bg-slate-800 border-none rounded-md opacity-50" />
            <span>Reserved</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;
