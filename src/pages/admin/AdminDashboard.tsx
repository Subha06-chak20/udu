import { useDatabase } from '../../store/DatabaseContext';
import { Users, Banknote, Ticket, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function AdminDashboard() {
  const { visitors, bookings, rides, bookingRides } = useDatabase();
  
  // Calculate revenue per ride
  const revenueData = rides.map(ride => {
    const ridesBooked = bookingRides.filter(br => br.ride_id === ride.ride_id);
    const revenue = ridesBooked.reduce((sum, br) => sum + (br.quantity * ride.price_per_ticket), 0);
    return {
      name: ride.name,
      revenue
    }
  });

  return (
    <div className="space-y-4 pb-10">
      <div className="flex items-center justify-between pb-2 border-b border-gray-800">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold neon-text tracking-tighter uppercase">
            Admin Panel <span className="text-neon-blue font-normal text-sm border border-neon-blue px-2 py-0.5 rounded ml-2 uppercase tracking-widest">Dashboard</span>
          </h1>
        </div>
        <div className="text-right hidden sm:block">
          <p className="text-[10px] text-gray-500 uppercase tracking-widest">CURRENT TRANSACTION</p>
          <p className="text-[10px] text-neon-green uppercase tracking-widest">COMMIT_STATE: SUCCESS</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-3 mt-4 auto-rows-[minmax(120px,auto)]">
        <div className="col-span-12 sm:col-span-6 lg:col-span-3 glass rounded-xl p-4 neon-border border-l-4 border-l-neon-blue">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold text-neon-blue uppercase tracking-wider">Total Visitors</h3>
            <Users className="text-neon-blue w-4 h-4" />
          </div>
          <p className="text-3xl font-bold text-foreground">{visitors.length}</p>
        </div>
        
        <div className="col-span-12 sm:col-span-6 lg:col-span-3 glass rounded-xl p-4 neon-border border-l-4 border-l-neon-pink">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold text-neon-pink uppercase tracking-wider">Total Bookings</h3>
            <Ticket className="text-neon-pink w-4 h-4" />
          </div>
          <p className="text-3xl font-bold text-foreground">{bookings.length}</p>
        </div>

        <div className="col-span-12 sm:col-span-6 lg:col-span-3 glass rounded-xl p-4 neon-border border-l-4 border-l-neon-green">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold text-neon-green uppercase tracking-wider">Total Revenue</h3>
            <Banknote className="text-neon-green w-4 h-4" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tighter text-foreground">
              ${bookings.reduce((sum, b) => sum + b.total_amount, 0)}
            </span>
          </div>
          <p className="text-[9px] text-gray-500 mt-1 uppercase tracking-tighter">Aggregate: SUM(amount)</p>
        </div>

        <div className="col-span-12 sm:col-span-6 lg:col-span-3 glass rounded-xl p-4 neon-border border-l-4 border-l-orange-400">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold text-orange-400 uppercase tracking-wider">Active Rides</h3>
            <Activity className="text-orange-400 w-4 h-4" />
          </div>
          <p className="text-3xl font-bold text-foreground">
            {rides.filter(r => r.status === 'Operational').length} <span className="text-zinc-500 text-lg">/ {rides.length}</span>
          </p>
        </div>

        <div className="col-span-12 glass rounded-xl p-4 neon-border mt-1 relative overflow-hidden min-h-[350px]">
          <h3 className="text-xs font-bold text-neon-blue mb-6 border-b border-gray-800 pb-2 uppercase tracking-wider">Revenue by Ride (Join Projection)</h3>
          <div className="h-64 flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="name" stroke="#a1a1aa" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#a1a1aa" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }}
                  itemStyle={{ color: '#00f3ff', fontWeight: 'bold' }}
                />
                <Bar dataKey="revenue" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

