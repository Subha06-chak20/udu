import { Link } from 'react-router-dom';
import { ArrowRight, Database, Server, Component, Code2 } from 'lucide-react';

export default function Home() {
  return (
    <div className="max-w-[1024px] mx-auto p-4 flex flex-col items-center justify-center min-h-[80vh] space-y-8 text-center overflow-auto pb-20">
      
      <div className="space-y-4">
        <div className="inline-block px-3 py-1 rounded-sm bg-black/40 border border-neon-blue/40 text-xs font-bold uppercase tracking-widest text-neon-blue mb-6 neon-border glass">
          DBMS Mini Project 2026
        </div>
        <h1 className="text-5xl md:text-6xl font-bold neon-text tracking-tighter uppercase text-foreground">
          Amusement Park
        </h1>
        <h2 className="text-3xl md:text-4xl text-neon-blue font-bold tracking-widest uppercase">
          Booking System
        </h2>
        <p className="text-sm text-gray-400 max-w-2xl mx-auto mt-4 tracking-wide">
          A demonstration of relational database concepts, ER modeling, normalization, and ACID transactions via a unified bento interface.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full pt-4">
        {[
          { title: 'Visitor Simulator', desc: 'Simulate ticket booking operations, concurrent transactions.', path: '/visitor/book', icon: Component, color: 'text-neon-pink', size: 'md:col-span-4 border-l-4 border-l-neon-pink' },
          { title: 'Admin Analytics', desc: 'Manage ride constraints, track DB aggregations & queries.', path: '/admin/dashboard', icon: Server, color: 'text-neon-green', size: 'md:col-span-4 border-l-4 border-l-neon-green' },
          { title: 'DBMS Visualizer', desc: 'Explore ER diagrams, run subqueries, normalization paths.', path: '/dbms/erd', icon: Database, color: 'text-neon-blue', size: 'md:col-span-4 border-l-4 border-l-neon-blue' },
        ].map((item, idx) => (
          <Link key={idx} to={item.path} className={`glass neon-border rounded-xl p-6 ${item.size} text-left flex flex-col hover:bg-white/5 transition-all group`}>
            <div className="flex justify-between items-start mb-4">
              <h3 className={`text-xs font-bold ${item.color} uppercase tracking-wider`}>{item.title}</h3>
              <item.icon size={18} className={`${item.color} opacity-80`} />
            </div>
            <p className="text-[11px] text-gray-400 mb-6 leading-relaxed flex-grow">{item.desc}</p>
            <div className="mt-auto flex items-center text-[10px] font-bold uppercase tracking-wider text-gray-300 group-hover:text-white">
              Launch Module <ArrowRight size={12} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 w-full glass neon-border rounded-xl p-6 text-left relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-neon-purple/10 blur-[50px] pointer-events-none"></div>
        <div className="flex items-center gap-3 mb-4 border-b border-gray-800 pb-3">
          <Code2 className="text-neon-purple" size={18} />
          <h2 className="text-xs font-bold text-neon-purple uppercase tracking-wider">System Architecture Constraints</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ul className="space-y-2 text-[11px] text-gray-400 list-none">
            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-neon-blue rounded-full"></div> <span><strong>Entities:</strong> Visitor, Ride, Booking, Booking_Ride, TimeSlot</span></li>
            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-neon-blue rounded-full"></div> <span><strong>Integrity:</strong> PK/FK enforced, atomicity on multi-insert</span></li>
            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-neon-blue rounded-full"></div> <span><strong>Normalization:</strong> Modeled explicitly up to 3NF</span></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
