import { Table as TableIcon } from 'lucide-react';
import { initialBookings, initialRides, initialVisitors, initialBookingRides } from '../../store/mockDb';

export default function RelationalSchema() {
  const schemas = [
    {
      table: 'Visitor',
      columns: ['visitor_id (VARCHAR, PK)', 'name (VARCHAR)', 'email (VARCHAR)', 'phone (VARCHAR)'],
      sampleData: initialVisitors
    },
    {
      table: 'Ride',
      columns: ['ride_id (VARCHAR, PK)', 'name (VARCHAR)', 'type (VARCHAR)', 'capacity (INT)', 'status (VARCHAR)'],
      sampleData: initialRides
    },
    {
      table: 'Booking',
      columns: ['booking_id (VARCHAR, PK)', 'visitor_id (VARCHAR, FK)', 'visit_date (DATE)', 'total_amount (DECIMAL)', 'payment_status (VARCHAR)'],
      sampleData: initialBookings
    },
    {
      table: 'Booking_Ride',
      columns: ['booking_id (VARCHAR, PK, FK)', 'ride_id (VARCHAR, PK, FK)', 'slot_id (VARCHAR, PK, FK)', 'quantity (INT)'],
      sampleData: initialBookingRides
    }
  ];

  return (
    <div className="space-y-8 pb-10">
      <div className="flex items-center justify-between pb-4">
        <div>
          <h1 className="text-xl font-bold flex items-center gap-2 text-white uppercase tracking-widest">
            <TableIcon className="text-neon-pink" size={20} />
            Relational Schema & Data
          </h1>
          <p className="text-gray-500 font-mono text-sm mt-1">
            Table definitions, constraints, and mock live data showcasing 3NF design.
          </p>
        </div>
      </div>
      
      <div className="space-y-8">
        {schemas.map(schema => (
          <div key={schema.table} className="glass neon-border border-l-neon-blue rounded-none flex flex-col relative w-full overflow-hidden">
            <div className="bg-black/60 px-6 py-4 border-b border-gray-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h3 className="font-mono text-neon-blue font-bold tracking-widest uppercase text-sm">{schema.table}</h3>
              <div className="text-[10px] text-gray-500 font-mono uppercase flex flex-wrap gap-2">
                {schema.columns.map((col, idx) => (
                  <span key={idx} className="bg-black border border-gray-800 px-2 py-1">{col}</span>
                ))}
              </div>
            </div>
            <div className="overflow-x-auto w-full">
              <table className="w-full text-sm text-left">
                <thead className="text-[10px] uppercase tracking-widest bg-black/40 text-gray-500 border-b border-gray-800">
                  <tr>
                    {Object.keys(schema.sampleData[0] || {}).map(key => (
                      <th key={key} className="px-6 py-4 font-bold">{key}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {schema.sampleData.slice(0, 4).map((row: any, i) => (
                    <tr key={i} className="hover:bg-white/5 transition-colors">
                      {Object.values(row).map((val: any, j) => (
                        <td key={j} className="px-6 py-4 font-mono text-gray-300 text-xs">
                          {String(val)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

