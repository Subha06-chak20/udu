import { useDatabase } from '../../store/DatabaseContext';

export default function AdminRides() {
  const { rides, updateRideStatus } = useDatabase();

  return (
    <div className="space-y-6 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold uppercase tracking-widest text-white">Ride Management</h1>
          <p className="text-sm font-mono text-gray-500 mt-1">Manage ride status to prevent bookings during maintenance.</p>
        </div>
      </div>

      <div className="glass neon-border border-l-neon-purple rounded-none">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-black/40 border-b border-gray-800 text-gray-400 uppercase text-[10px] tracking-widest font-bold">
              <tr>
                <th className="px-6 py-4">Ride ID</th>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Capacity</th>
                <th className="px-6 py-4">Status (Editable)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {rides.map(ride => (
                <tr key={ride.ride_id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-mono text-gray-500">{ride.ride_id}</td>
                  <td className="px-6 py-4 font-bold text-white uppercase tracking-wider text-xs">{ride.name}</td>
                  <td className="px-6 py-4 text-gray-300 font-mono text-xs">{ride.type}</td>
                  <td className="px-6 py-4 text-neon-blue font-mono">{ride.capacity}</td>
                  <td className="px-6 py-4">
                    <select 
                      value={ride.status}
                      onChange={(e) => updateRideStatus(ride.ride_id, e.target.value as any)}
                      className={`text-xs px-3 py-1.5 border focus:outline-none transition-colors max-w-xs cursor-pointer font-bold tracking-wider uppercase ${
                        ride.status === 'Operational' ? 'bg-neon-green/10 text-neon-green border-neon-green/30' :
                        ride.status === 'Maintenance' ? 'bg-orange-500/10 text-orange-400 border-orange-500/30' :
                        'bg-red-500/10 text-red-500 border-red-500/30'
                      }`}
                    >
                      <option className="bg-background text-white" value="Operational">Operational</option>
                      <option className="bg-background text-white" value="Maintenance">Maintenance</option>
                      <option className="bg-background text-white" value="Closed">Closed</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="bg-black/40 px-6 py-3 border-t border-gray-800 text-[10px] text-gray-500 flex items-center justify-between font-mono uppercase">
          <span>Row count: {rides.length}</span>
          <span className="text-neon-purple/70">-- Admin Update Operation updates Ride entity</span>
        </div>
      </div>
    </div>
  );
}

