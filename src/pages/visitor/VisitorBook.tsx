import { useState } from 'react';
import { useDatabase } from '../../store/DatabaseContext';
import { ShoppingCart, Calendar as CalendarIcon, Clock, CheckCircle } from 'lucide-react';

export default function VisitorBook() {
  const { rides, timeSlots, addBooking } = useDatabase();
  const [selectedDate, setSelectedDate] = useState('');
  const [cart, setCart] = useState<{ride_id: string, slot_id: string, qty: number}[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleAddToCart = (ride_id: string, slot_id: string) => {
    if (!slot_id) return;
    setCart(prev => {
      const existing = prev.find(i => i.ride_id === ride_id && i.slot_id === slot_id);
      if (existing) {
        return prev.map(i => i === existing ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ride_id, slot_id, qty: 1 }];
    });
  };

  const handleCheckout = () => {
    if (!selectedDate || cart.length === 0) return;
    
    // Calculate total
    const total = cart.reduce((sum, item) => {
      const ride = rides.find(r => r.ride_id === item.ride_id);
      return sum + (ride?.price_per_ticket || 0) * item.qty;
    }, 0);

    const bookingId = `B${Date.now().toString().slice(-4)}`;
    
    // Create booking
    addBooking({
      booking_id: bookingId,
      visitor_id: 'V001', // Hardcoded mock logged-in user
      visit_date: selectedDate,
      total_amount: total,
      payment_status: 'Completed',
      booking_timestamp: new Date().toISOString()
    }, cart.map(item => ({
      booking_id: bookingId,
      ride_id: item.ride_id,
      slot_id: item.slot_id,
      quantity: item.qty
    })));

    setIsSuccess(true);
    setCart([]);
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <CheckCircle className="text-neon-green w-24 h-24 mb-4" />
        <h2 className="text-3xl font-bold text-white">Booking Confirmed!</h2>
        <p className="text-zinc-400">Transaction completed successfully.</p>
        <button onClick={() => setIsSuccess(false)} className="mt-8 px-6 py-2 bg-neon-blue/20 text-neon-blue border border-neon-blue/50 rounded-lg hover:bg-neon-blue/30 transition">
          Book More Rides
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pb-10">
      <div className="lg:col-span-8 flex flex-col gap-4">
        {/* Date Selector */}
        <div className="glass neon-border p-4 rounded-xl">
          <h2 className="text-xs font-bold text-neon-blue mb-3 uppercase tracking-wider flex items-center gap-2">
            <CalendarIcon size={14} /> Global Transaction Date
          </h2>
          <div className="bg-black/40 p-2 rounded border border-gray-800">
            <input 
              type="date" 
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full bg-transparent text-sm text-foreground focus:outline-none [color-scheme:dark]"
            />
          </div>
        </div>

        {/* Ride Selection */}
        <div className="glass neon-border p-4 rounded-xl flex-1 border-l-4 border-l-neon-pink">
          <h2 className="text-xs font-bold text-neon-pink mb-4 uppercase tracking-wider">Available Capacity & Time Slots</h2>
          <div className="space-y-3">
            {rides.filter(r => r.status === 'Operational').map(ride => (
              <div key={ride.ride_id} className="bg-black/40 p-3 rounded border border-gray-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-sm text-foreground uppercase tracking-widest">{ride.name}</h3>
                  <div className="flex items-center gap-3 text-[10px] text-gray-500 mt-1 uppercase">
                    <span>{ride.type}</span>
                    <span><strong className="text-gray-300">MAX:</strong> {ride.capacity}</span>
                    <span className="text-neon-green font-bold">RATE: ${ride.price_per_ticket}</span>
                    <span className="text-pink-400 font-mono">ID: {ride.ride_id}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <select id={`slot-${ride.ride_id}`} className="bg-black border border-gray-700 rounded px-2 py-1.5 text-xs text-gray-300 focus:outline-none focus:border-neon-pink transition-colors">
                    <option value="">-- TIME SLOT --</option>
                    {timeSlots.map(slot => (
                      <option key={slot.slot_id} value={slot.slot_id}>{slot.start_time} - {slot.end_time} ({slot.slot_id})</option>
                    ))}
                  </select>
                  <button 
                    onClick={() => {
                      const sel = document.getElementById(`slot-${ride.ride_id}`) as HTMLSelectElement;
                      handleAddToCart(ride.ride_id, sel.value);
                    }}
                    className="bg-neon-pink/20 text-neon-pink border border-neon-pink/50 hover:bg-neon-pink/40 px-3 py-1.5 rounded text-xs font-bold transition-all uppercase"
                  >
                    SELECT
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cart Summary Bento */}
      <div className="lg:col-span-4 glass neon-border p-4 rounded-xl h-fit sticky top-24 border-l-4 border-l-neon-green">
        <h2 className="text-xs font-bold text-neon-green mb-3 uppercase tracking-wider flex items-center gap-2 border-b border-gray-800 pb-2">
          <ShoppingCart size={14} /> 
          Commit Payload
        </h2>
        
        {cart.length === 0 ? (
          <p className="text-gray-500 text-[10px] py-4 uppercase tracking-widest">No foreign keys staged.</p>
        ) : (
          <div className="space-y-3 mt-3">
            {cart.map((item, idx) => {
              const ride = rides.find(r => r.ride_id === item.ride_id);
              const slot = timeSlots.find(s => s.slot_id === item.slot_id);
              return (
                <div key={idx} className="flex justify-between items-start text-xs bg-black/40 p-2 rounded">
                  <div>
                    <div className="text-gray-300 font-bold tracking-wider">{item.qty}x {ride?.name}</div>
                    <div className="text-gray-500 flex items-center gap-1 text-[9px] mt-1 font-mono uppercase">
                      <Clock size={10} /> SLOT_ID: {slot?.start_time}
                    </div>
                  </div>
                  <div className="text-gray-400 font-mono">
                    ${(ride?.price_per_ticket || 0) * item.qty}
                  </div>
                </div>
              )
            })}
            
            <div className="border-t border-gray-800 pt-3 mt-4 flex justify-between items-center tracking-wider text-sm font-bold text-gray-300 uppercase">
              <span>Aggregation</span>
              <span className="text-neon-green text-lg font-mono">
                ${cart.reduce((sum, item) => sum + (rides.find(r => r.ride_id === item.ride_id)?.price_per_ticket || 0) * item.qty, 0)}
              </span>
            </div>

            <button 
              onClick={handleCheckout}
              disabled={!selectedDate}
              className="w-full mt-4 bg-neon-green/90 text-black font-bold py-2.5 rounded text-xs uppercase tracking-widest hover:bg-neon-green transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Execute Txn
            </button>
            {!selectedDate && cart.length > 0 && (
              <p className="text-red-400 text-[9px] text-center uppercase tracking-widest">Awaiting Date Assignment</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

