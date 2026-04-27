import { Workflow, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function Normalization() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4">
        <div>
          <h1 className="text-xl font-bold flex items-center gap-2 text-white uppercase tracking-widest">
            <Workflow className="text-neon-purple" size={20} />
            Normalization Walkthrough (1NF → 3NF)
          </h1>
          <p className="text-gray-500 font-mono text-sm mt-1">
            Demonstrating how the booking system schema was refined to prevent anomalies.
          </p>
        </div>
      </div>

      <div className="space-y-8 mt-6">
        <div className="relative border-l-2 border-gray-800 ml-4 pl-8 py-2">
          <div className="absolute w-4 h-4 bg-red-500 rounded-none -left-[9px] top-4 shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
          <h2 className="text-lg font-bold text-white uppercase tracking-widest">Unnormalized Form (UNF)</h2>
          <p className="text-gray-400 mt-2 text-xs font-mono max-w-3xl">
            A single massive table containing ALL data: Visitor info, Booking info, Array of Rides, Array of Time slots.
          </p>
          <div className="bg-red-500/10 border border-red-500/20 p-4 font-mono text-[10px] uppercase tracking-widest mt-4 text-red-400">
            <div className="flex items-center gap-2 font-bold mb-2"><AlertTriangle size={14} /> Anomalies:</div>
            <ul className="list-disc list-inside opacity-90 space-y-1">
              <li>Contains multi-valued attributes (arrays of rides in a single cell).</li>
              <li>Massive data redundancy.</li>
            </ul>
          </div>
        </div>

        <div className="relative border-l-2 border-gray-800 ml-4 pl-8 py-2">
          <div className="absolute w-4 h-4 bg-orange-500 rounded-none -left-[9px] top-4 shadow-[0_0_10px_rgba(249,115,22,0.8)]" />
          <h2 className="text-lg font-bold text-white uppercase tracking-widest">First Normal Form (1NF)</h2>
          <p className="text-gray-400 mt-2 text-xs font-mono max-w-3xl">
            Atomic values only. Multi-valued attributes were expanded into multiple rows. 
          </p>
          <div className="bg-orange-500/10 border border-orange-500/20 p-4 font-mono text-[10px] uppercase tracking-widest mt-4 text-orange-400">
            <div className="flex items-center gap-2 font-bold mb-2"><AlertTriangle size={14} /> Anomalies:</div>
            <ul className="list-disc list-inside opacity-90 space-y-1">
              <li>Visitor name is repeated for every ride they book (Insertion/Update anomaly).</li>
              <li>Primary Key is a composite of (booking_id, ride_id), but VisitorName depends only on booking_id (Partial Dependency).</li>
            </ul>
          </div>
        </div>

        <div className="relative border-l-2 border-gray-800 ml-4 pl-8 py-2">
          <div className="absolute w-4 h-4 bg-neon-yellow rounded-none -left-[9px] top-4 shadow-[0_0_10px_rgba(250,204,21,0.8)]" />
          <h2 className="text-lg font-bold text-white uppercase tracking-widest">Second Normal Form (2NF)</h2>
          <p className="text-gray-400 mt-2 text-xs font-mono max-w-3xl">
            Removed Partial Dependencies. Created separate tables for <b>Visitor_Booking</b> and <b>Booking_Ride</b>.
          </p>
          <div className="bg-neon-yellow/10 border border-neon-yellow/20 p-4 font-mono text-[10px] uppercase tracking-widest mt-4 text-neon-yellow">
            <div className="flex items-center gap-2 font-bold mb-2"><AlertTriangle size={14} /> Anomalies:</div>
            <ul className="list-disc list-inside opacity-90 space-y-1">
              <li>If "Visitor_Booking" table stores VisitorName, it depends on VisitorID, not BookingID (Transitive Dependency).</li>
            </ul>
          </div>
        </div>

        <div className="relative border-l-2 border-neon-green ml-4 pl-8 py-2">
          <div className="absolute w-4 h-4 bg-neon-green rounded-none -left-[9px] top-4 shadow-[0_0_15px_rgba(57,255,20,1)]" />
          <h2 className="text-lg font-bold text-white uppercase tracking-widest flex items-center flex-wrap gap-2">
            Third Normal Form (3NF) 
            <span className="text-[10px] bg-neon-green/20 text-neon-green py-0.5 px-2 border border-neon-green/50">CURRENT TARGET</span>
          </h2>
          <p className="text-gray-400 mt-2 text-xs font-mono max-w-3xl">
            Removed Transitive Dependencies. <b>Visitor</b> data is completely separated from <b>Booking</b> data.
          </p>
          <div className="bg-neon-green/10 border border-neon-green/20 p-4 font-mono text-[10px] uppercase tracking-widest mt-4 text-neon-green">
            <div className="flex items-center gap-2 font-bold mb-2"><CheckCircle2 size={14} /> Resolved:</div>
            <ul className="list-disc list-inside opacity-90 space-y-1">
              <li>No duplicate data insertion required.</li>
              <li>Updating a visitor's name updates it everywhere instantly.</li>
              <li>Every non-key attribute is strictly dependent on the primary key, the whole primary key, and nothing but the primary key.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

