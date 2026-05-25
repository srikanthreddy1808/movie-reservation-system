import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../services/api';
import { Ticket, Calendar, Clock, MapPin, Loader2, CheckCircle2, Star } from 'lucide-react';

const BookingHistory = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const showSuccess = location.state?.success;

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await api.get('/bookings/user/history');
        // Sort by date (descending)
        const sorted = response.data.sort((a, b) => new Date(b.bookingDate) - new Date(a.bookingDate));
        setBookings(sorted);
      } catch (error) {
        console.error('Error fetching history', error);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <Loader2 className="w-12 h-12 text-primary animate-spin" />
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      {showSuccess && (
        <div className="bg-emerald-500/10 border border-emerald-500 text-emerald-500 p-6 rounded-3xl flex items-center gap-4 animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="p-3 bg-emerald-500 rounded-full text-white">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold">Booking Successful!</h3>
            <p className="opacity-80">Your tickets have been reserved. Enjoy the movie!</p>
          </div>
        </div>
      )}

      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black mb-2">My Bookings</h1>
          <p className="text-slate-500">You have booked {bookings.length} movie tickets.</p>
        </div>
        <div className="flex gap-4">
          <div className="text-center px-4 py-2 glass rounded-2xl">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Upcoming</p>
            <p className="text-xl font-bold text-primary">{bookings.filter(b => new Date(b.bookingDate) >= new Date()).length}</p>
          </div>
          <div className="text-center px-4 py-2 glass rounded-2xl">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Past</p>
            <p className="text-xl font-bold text-slate-300">{bookings.filter(b => new Date(b.bookingDate) < new Date()).length}</p>
          </div>
        </div>
      </div>

      {bookings.length > 0 ? (
        <div className="space-y-6">
          {bookings.map((booking) => {
            const isUpcoming = new Date(booking.bookingDate) >= new Date();
            return (
              <div 
                key={booking.id}
                className={`glass p-8 rounded-3xl border-slate-800 flex flex-col md:flex-row gap-8 relative overflow-hidden group transition-all hover:border-slate-700`}
              >
                {/* Status Bar */}
                <div className={`absolute top-0 left-0 w-2 h-full ${isUpcoming ? 'bg-primary' : 'bg-slate-700'}`} />
                
                <div className="w-full md:w-48 aspect-[2/3] bg-slate-800 rounded-xl flex items-center justify-center shrink-0">
                  <Ticket className="w-16 h-16 text-slate-700 group-hover:text-primary/20 transition-colors" />
                </div>
                
                <div className="flex-1 space-y-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                         <span className={`text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-tighter ${isUpcoming ? 'bg-primary/20 text-primary' : 'bg-slate-800 text-slate-500'}`}>
                           {isUpcoming ? 'Confirmed' : 'Completed'}
                         </span>
                         <span className="text-slate-700 text-xs font-bold">#ORD-{booking.id}</span>
                      </div>
                      <h2 className="text-2xl font-black group-hover:text-primary transition-colors">{booking.show.movie.title}</h2>
                    </div>
                    <div className="text-right">
                      <p className="text-slate-500 text-xs font-bold uppercase">Seats</p>
                      <p className="text-lg font-mono font-bold text-slate-300">{booking.seats}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 text-slate-400">
                      <div className="p-2 bg-slate-900 rounded-lg"><MapPin className="w-4 h-4" /></div>
                      <div>
                        <p className="text-xs font-bold text-slate-600">Theatre</p>
                        <p className="text-sm font-medium">{booking.show.theatre.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-slate-400">
                      <div className="p-2 bg-slate-900 rounded-lg"><Calendar className="w-4 h-4" /></div>
                      <div>
                        <p className="text-xs font-bold text-slate-600">Date & Time</p>
                        <p className="text-sm font-medium">{booking.bookingDate} • {booking.show.showTime}</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-900 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                       <Star className="w-4 h-4 text-primary fill-primary" />
                       <span className="text-sm font-bold">4.5 Rating</span>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-slate-500 uppercase">Paid Amount</p>
                      <p className="text-xl font-black text-white">₹{booking.show.ticketPrice * booking.seats.split(',').length}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-24 glass rounded-3xl border-dashed border-slate-800">
          <Ticket className="w-20 h-20 text-slate-800 mx-auto mb-6" />
          <h3 className="text-2xl font-bold">No bookings yet</h3>
          <p className="text-slate-500 max-w-sm mx-auto mt-2">
            You haven't made any reservations. Explore the latest movies and book your first show!
          </p>
          <button className="mt-8 px-8 py-3 primary-gradient rounded-xl font-bold shadow-lg shadow-red-500/20">
             Explore Movies
          </button>
        </div>
      )}
    </div>
  );
};

export default BookingHistory;
