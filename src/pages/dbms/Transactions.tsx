import { ArrowRight, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

export default function Transactions() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % 6);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4">
        <div>
          <h1 className="text-xl font-bold flex items-center gap-2 text-white uppercase tracking-widest">
            <span className="text-neon-pink">ACID Transactions</span> & Concurrency
          </h1>
          <p className="text-gray-500 font-mono text-sm mt-1">
            Visualizing the atomic nature of the ticket booking process.
          </p>
        </div>
      </div>

      <div className="p-8 glass neon-border border-l-neon-purple rounded-none relative overflow-hidden">
        <h3 className="font-bold text-lg mb-8 text-white uppercase tracking-widest text-center">Booking Transaction Lifecycle</h3>
        
        <div className="flex flex-col space-y-4 relative z-10 w-full max-w-2xl mx-auto font-mono">
          {/* Step 1 */}
          <div className={`p-4 flex items-center gap-4 transition-all border ${step >= 1 ? 'bg-black/60 border-gray-800' : 'opacity-30 border-transparent'}`}>
            <Clock className={step >= 1 ? 'text-neon-blue' : 'text-gray-600'} size={20} />
            <div>
              <div className="font-bold text-white uppercase tracking-widest text-xs">BEGIN TRANSACTION</div>
              <div className="text-[10px] text-gray-500">START TRANSACTION;</div>
            </div>
          </div>

          {/* Step 2 */}
          <div className={`p-4 flex items-center gap-4 transition-all ml-8 border ${step >= 2 ? 'bg-black/60 border-gray-800' : 'opacity-30 border-transparent'}`}>
            <ArrowRight className={step >= 2 ? 'text-neon-pink' : 'text-gray-600'} size={20} />
            <div>
              <div className="font-bold text-white uppercase tracking-widest text-xs">Insert into Booking</div>
              <div className="text-[10px] text-gray-500">INSERT INTO Booking (visitor_id, date) VALUES ('V001', '2026-05-01');</div>
            </div>
          </div>

          {/* Step 3 */}
          <div className={`p-4 flex items-center gap-4 transition-all ml-8 border ${step >= 3 ? 'bg-black/60 border-gray-800' : 'opacity-30 border-transparent'}`}>
            <ArrowRight className={step >= 3 ? 'text-neon-pink' : 'text-gray-600'} size={20} />
            <div>
              <div className="font-bold text-white uppercase tracking-widest text-xs">Insert into Booking_Ride (Multiple)</div>
              <div className="text-[10px] text-gray-500">INSERT INTO Booking_Ride (booking_id, ride_id) VALUES (LAST_INSERT_ID(), 'R001');</div>
            </div>
          </div>
          
           {/* Step 4 */}
           <div className={`p-4 flex flex-col gap-2 transition-all ml-8 border ${step >= 4 ? 'bg-black/60 border-gray-800' : 'opacity-30 border-transparent'}`}>
            <div className="flex items-center gap-4">
              <ArrowRight className={step >= 4 ? 'text-neon-purple' : 'text-gray-600'} size={20} />
              <div>
                <div className="font-bold text-white uppercase tracking-widest text-xs">Update Ride Capacity Check</div>
                <div className="text-[10px] text-gray-500">UPDATE Ride SET capacity = capacity - 1 WHERE ride_id = 'R001' AND capacity &gt; 0;</div>
              </div>
            </div>
            {step === 4 && (
              <motion.div initial={{opacity:0}} animate={{opacity:1}} className="ml-10 text-[10px] text-neon-purple italic">
                -- Checking constraint: If capacity drops below 0, throw error.
              </motion.div>
            )}
          </div>

          {/* Step 5 */}
          <div className={`p-4 flex items-center gap-4 transition-all border ${step >= 5 ? 'bg-neon-green/10 border-neon-green/30' : 'opacity-30 border-transparent'}`}>
            <CheckCircle2 className={step >= 5 ? 'text-neon-green' : 'text-gray-600'} size={20} />
            <div>
              <div className="font-bold text-neon-green uppercase tracking-widest text-xs">COMMIT</div>
              <div className="text-[10px] text-neon-green/50">COMMIT;</div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-red-500/10 border border-red-500/20 p-8 glass mt-6 rounded-none">
        <h3 className="font-bold flex items-center gap-2 text-red-500 uppercase tracking-widest"><XCircle size={18} /> Rollback Scenario (Atomicity)</h3>
        <p className="text-sm font-mono text-red-400 mt-4 leading-relaxed">
          If Step 4 fails (e.g., ride is fully booked by a concurrent user between Step 1 and Step 4), the entire transaction is rolled back. The inserted <span className="bg-black/40 border border-red-900/50 px-2 py-0.5">Booking</span> from Step 2 is removed automatically, ensuring database integrity. No partial bookings occur.
        </p>
      </div>
    </div>
  );
}

