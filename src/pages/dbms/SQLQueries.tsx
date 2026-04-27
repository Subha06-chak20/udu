import { useState } from 'react';
import { TerminalSquare, Play, DatabaseZap } from 'lucide-react';
import { useDatabase } from '../../store/DatabaseContext';

export default function SQLQueries() {
  const { visitors, bookings, rides } = useDatabase();
  
  const [activeQuery, setActiveQuery] = useState(0);

  const queries = [
    {
      title: 'Join: Visitor & Bookings',
      sql: `SELECT v.name, b.visit_date, b.total_amount 
FROM Visitor v 
JOIN Booking b ON v.visitor_id = b.visitor_id;`,
      execute: () => {
        return bookings.map(b => {
          const v = visitors.find(v => v.visitor_id === b.visitor_id);
          return { name: v?.name, visit_date: b.visit_date, total_amount: b.total_amount };
        });
      }
    },
    {
      title: 'Aggregate: Total Revenue',
      sql: `SELECT SUM(total_amount) AS Total_Revenue 
FROM Booking 
WHERE payment_status = 'Completed';`,
      execute: () => {
        const total = bookings
          .filter(b => b.payment_status === 'Completed')
          .reduce((sum, b) => sum + b.total_amount, 0);
        return [{ Total_Revenue: total }];
      }
    },
    {
      title: 'Subquery: Rides with above average capacity',
      sql: `SELECT name, capacity 
FROM Ride 
WHERE capacity > (SELECT AVG(capacity) FROM Ride);`,
      execute: () => {
        const avg = rides.reduce((s, r) => s + r.capacity, 0) / rides.length;
        return rides.filter(r => r.capacity > avg).map(r => ({ name: r.name, capacity: r.capacity }));
      }
    }
  ];

  const currentQuery = queries[activeQuery];
  const results = currentQuery.execute();

  return (
    <div className="space-y-6 flex flex-col h-full min-h-[600px]">
      <div className="flex items-center justify-between pb-4">
        <div>
          <h1 className="text-xl font-bold flex items-center gap-2 text-white uppercase tracking-widest">
            <TerminalSquare className="text-neon-green" size={20} />
            SQL Query Lab
          </h1>
          <p className="text-gray-500 font-mono text-sm mt-1">
            Simulate standard query operations to verify relational algebra and constraints.
          </p>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-4 mb-4">
        {queries.map((q, i) => (
          <button 
            key={i} 
            onClick={() => setActiveQuery(i)}
            className={`px-6 py-3 font-mono uppercase text-[10px] tracking-widest transition-all glass ${
              activeQuery === i 
                ? 'neon-border border-l-neon-green text-neon-green' 
                : 'border border-gray-800 text-gray-400 hover:text-white'
            }`}
          >
            {q.title}
          </button>
        ))}
      </div>

      <div className="glass neon-border border-l-neon-blue flex-1 flex flex-col rounded-none overflow-hidden h-full">
        <div className="bg-black/60 border-b border-gray-800 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-gray-500 text-xs font-mono uppercase tracking-widest">
            <span>mysql&gt;</span>
          </div>
          <button className="flex items-center gap-2 text-[10px] bg-neon-green/10 border border-neon-green/30 text-neon-green px-4 py-2 font-bold uppercase tracking-widest hover:bg-neon-green/20 transition-colors">
            <Play size={12} /> Execute Auto
          </button>
        </div>
        
        <div className="p-6 font-mono text-sm text-neon-blue bg-black/40 overflow-x-auto whitespace-pre border-b border-gray-800">
          {currentQuery.sql}
        </div>
        
        <div className="flex-1 bg-black/20 p-6 font-mono overflow-auto">
          <div className="text-gray-500 mb-4 text-xs uppercase tracking-widest">-- Output ({results.length} rows)</div>
          <table className="w-full text-left">
            <thead className="bg-black/60 text-gray-400 text-[10px] uppercase tracking-widest border border-gray-800 border-b-none">
              <tr>
                {Object.keys(results[0] || {}).map(k => (
                  <th key={k} className="p-4 border-r border-gray-800 last:border-r-0">{k}</th>
                ))}
              </tr>
            </thead>
            <tbody className="text-gray-300 text-xs border border-gray-800">
              {results.map((row, i) => (
                <tr key={i} className="hover:bg-white/5 border-b border-gray-800 last:border-b-0">
                  {Object.values(row).map((val: any, j) => (
                    <td key={j} className="p-4 border-r border-gray-800 last:border-r-0">{val}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="text-gray-500 mt-6 text-[10px] uppercase tracking-widest flex items-center gap-2">
            <DatabaseZap size={14} className="text-neon-pink" /> 
            Query execution completed in <span className="text-white border border-gray-800 px-2 py-0.5 bg-black ml-1">0.0{(Math.random()*9).toFixed(0)} ms</span>
          </div>
        </div>
      </div>
    </div>
  );
}

