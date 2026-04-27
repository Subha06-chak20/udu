import { Outlet, Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { Network, Table2, TerminalSquare, DatabaseZap, Workflow } from 'lucide-react';

export default function DbmsLayout() {
  const location = useLocation();
  const tabs = [
    { name: 'ER Diagram', path: '/dbms/erd', icon: Network },
    { name: 'Relational Schema', path: '/dbms/schema', icon: Table2 },
    { name: 'SQL Sandbox', path: '/dbms/sql', icon: TerminalSquare },
    { name: 'Normalization', path: '/dbms/normalization', icon: Workflow },
    { name: 'Advanced Concepts', path: '/dbms/transactions', icon: DatabaseZap },
  ];

  return (
    <div className="w-full max-w-[1200px] mx-auto p-4 flex flex-col md:flex-row gap-4 h-full">
      {/* Sidebar for DBMS */}
      <div className="w-full md:w-64 flex flex-col gap-2 shrink-0 glass neon-border rounded-xl p-4">
        <h2 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4 border-b border-gray-800 pb-2">DBMS Interface</h2>
        {tabs.map(tab => {
          const isActive = location.pathname === tab.path;
          const Icon = tab.icon;
          return (
            <Link
              key={tab.path}
              to={tab.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded transition-all text-xs uppercase tracking-wider font-bold",
                isActive ? "bg-neon-blue/10 text-neon-blue border-l-2 border-neon-blue" : "text-gray-400 hover:bg-white/5 hover:text-white border-l-2 border-transparent"
              )}
            >
              <Icon size={14} />
              {tab.name}
            </Link>
          )
        })}
      </div>
      
      {/* Content Area */}
      <div className="flex-1 glass neon-border rounded-xl p-6 overflow-hidden min-h-[70vh]">
        <Outlet />
      </div>
    </div>
  );
}
