import { Outlet, Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { Activity, Users, Ticket, Settings2 } from 'lucide-react';

export default function AdminLayout() {
  const location = useLocation();
  const tabs = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: Activity },
    { name: 'Rides Management', path: '/admin/rides', icon: Settings2 },
  ];

  return (
    <div className="max-w-[1024px] mx-auto p-4">
      <div className="flex items-center gap-6 mb-6 border-b border-gray-800 pb-2 w-full overflow-x-auto text-[10px] font-bold uppercase tracking-widest text-gray-500">
        {tabs.map(tab => {
          const isActive = location.pathname === tab.path;
          const Icon = tab.icon;
          return (
            <Link
              key={tab.path}
              to={tab.path}
              className={cn(
                "flex items-center gap-1.5 pb-1 whitespace-nowrap transition-colors",
                isActive ? "text-neon-purple border-b-2 border-neon-purple" : "hover:text-white"
              )}
            >
              <Icon size={14} />
              {tab.name}
            </Link>
          )
        })}
      </div>
      <Outlet />
    </div>
  );
}
