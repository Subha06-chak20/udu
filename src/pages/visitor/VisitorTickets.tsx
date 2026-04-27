import { useDatabase } from '../../store/DatabaseContext';
import { QrCode, Ticket, Calendar, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';

export default function VisitorTickets() {
  const { bookings, bookingRides, rides, timeSlots } = useDatabase();
  
  // Hardcoded for mock visitor V001
  const myBookings = bookings.filter(b => b.visitor_id === 'V001').sort((a,b) => new Date(b.booking_timestamp).getTime() - new Date(a.booking_timestamp).getTime());

  if (myBookings.length === 0) {
    return <div className="text-center py-20 text-zinc-500">No tickets found.</div>;
  }

  return (
    <div className="space-y-6 pb-12">
      <h2 className="text-xl font-bold uppercase tracking-widest text-white mb-6">My Tickets</h2>
      
      {myBookings.map(booking => {
        const myRides = bookingRides.filter(br => br.booking_id === booking.booking_id);
        
        return (
          <div key={booking.booking_id} className="glass neon-border border-l-neon-pink rounded-none flex flex-col md:flex-row relative">
            <div className="flex-1 p-6 border-b md:border-b-0 md:border-r border-gray-800 border-dashed">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-lg text-white flex items-center gap-2 uppercase tracking-wide">
                  <Ticket className="text-neon-pink" size={20} /> 
                  #{booking.booking_id}
                </h3>
                <span className="bg-neon-green/10 text-neon-green border border-neon-green/30 px-2 py-1 text-[10px] uppercase tracking-widest flex items-center gap-1 font-bold">
                  <CheckCircle size={10} /> {booking.payment_status}
                </span>
              </div>
              
              <div className="flex items-center gap-2 text-gray-400 mb-8 font-mono text-xs uppercase tracking-wider">
                <Calendar size={14} className="text-neon-blue" /> 
                <span>Visit Date: <strong className="text-white ml-2">{format(new Date(booking.visit_date), 'PPP')}</strong></span>
              </div>

              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">Rides Included</h4>
                {myRides.map((br, idx) => {
                  const ride = rides.find(r => r.ride_id === br.ride_id);
                  const slot = timeSlots.find(s => s.slot_id === br.slot_id);
                  return (
                    <div key={idx} className="flex justify-between items-center bg-black/40 p-3 border border-gray-800 hover:border-neon-blue/30 transition-colors">
                      <div>
                        <div className="font-bold text-white uppercase tracking-wider text-xs">{br.quantity}x {ride?.name}</div>
                        <div className="text-[10px] text-neon-blue font-mono mt-1">{slot?.start_time} - {slot?.end_time}</div>
                      </div>
                      <div className="bg-black/60 border border-gray-700 text-gray-400 text-[10px] px-2 py-1 font-mono">
                        {ride?.ride_id}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="w-full md:w-64 bg-black/40 flex flex-col items-center justify-center p-8 relative">
              <div className="absolute top-0 -left-6 w-12 h-12 bg-background rounded-full hidden md:block mt-[-24px] border-b border-r border-gray-800 border-dashed"></div>
              <div className="absolute bottom-0 -left-6 w-12 h-12 bg-background rounded-full hidden md:block mb-[-24px] border-t border-r border-gray-800 border-dashed"></div>
              
              <div className="bg-white p-3 mb-6 relative group">
                <div className="absolute inset-0 bg-neon-pink/50 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <QrCode size={100} className="text-black relative z-10" />
              </div>
              <div className="text-center font-mono text-neon-pink text-[10px] uppercase tracking-widest mt-2 border border-neon-pink/30 px-3 py-1 bg-neon-pink/10">
                Scan at Gate
              </div>
              <div className="font-bold text-white mt-8 text-2xl tracking-widest font-mono group">
                <span className="text-neon-green">$</span>{booking.total_amount.toFixed(2)}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

