import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { DatabaseProvider } from './store/DatabaseContext';
import { cn } from './lib/utils';
import { Database, Ticket, Settings, LayoutDashboard } from 'lucide-react';
import Home from './pages/Home';
import VisitorLayout from './pages/visitor/VisitorLayout';
import AdminLayout from './pages/admin/AdminLayout';
import DbmsLayout from './pages/dbms/DbmsLayout';

import VisitorBook from './pages/visitor/VisitorBook';
import VisitorTickets from './pages/visitor/VisitorTickets';
import VisitorFeedback from './pages/visitor/VisitorFeedback';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminRides from './pages/admin/AdminRides';
import ERDiagram from './pages/dbms/ERDiagram';
import RelationalSchema from './pages/dbms/RelationalSchema';
import SQLQueries from './pages/dbms/SQLQueries';
import Normalization from './pages/dbms/Normalization';
import Transactions from './pages/dbms/Transactions';

function MainNav() {
  const location = useLocation();
  
  const navItems = [
    { name: 'Project Overview', path: '/', icon: LayoutDashboard },
    { name: 'Visitor Portal', path: '/visitor/book', icon: Ticket },
    { name: 'Admin Dashboard', path: '/admin/dashboard', icon: Settings },
    { name: 'DBMS Visualizer', path: '/dbms/erd', icon: Database },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex flex-col md:flex-row md:items-end justify-between px-6 pb-2 pt-4 bg-background border-b border-gray-800">
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-xl font-bold neon-text tracking-tighter uppercase flex items-center gap-2">
            ThrillBase <Database size={16} className="text-neon-blue" />
            <span className="text-neon-blue font-normal text-[10px] border border-neon-blue px-2 py-0.5 rounded ml-1 uppercase tracking-widest hidden sm:inline-block">v4.0 DB</span>
          </h1>
          <p className="text-[9px] text-gray-500 uppercase tracking-widest hidden sm:block mt-0.5">DBMS Ticketing Frontend Node</p>
        </div>
      </div>
      
      <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-4 md:mt-0 overflow-x-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || 
                           (item.path !== '/' && location.pathname.startsWith(item.path.split('/').slice(0, 2).join('/')));
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-1.5 pb-1 whitespace-nowrap transition-all",
                isActive 
                  ? "text-neon-blue border-b-2 border-neon-blue" 
                  : "hover:text-white"
              )}
            >
              <Icon size={12} className={isActive ? "text-neon-blue" : ""} />
              {item.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <DatabaseProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-background text-foreground flex flex-col pt-16">
          <MainNav />
          <main className="flex-1 overflow-auto">
            <Routes>
              <Route path="/" element={<Home />} />
              
              <Route path="/visitor" element={<VisitorLayout />}>
                <Route path="book" element={<VisitorBook />} />
                <Route path="tickets" element={<VisitorTickets />} />
                <Route path="feedback" element={<VisitorFeedback />} />
              </Route>
              
              <Route path="/admin" element={<AdminLayout />}>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="rides" element={<AdminRides />} />
              </Route>
              
              <Route path="/dbms" element={<DbmsLayout />}>
                <Route path="erd" element={<ERDiagram />} />
                <Route path="schema" element={<RelationalSchema />} />
                <Route path="sql" element={<SQLQueries />} />
                <Route path="normalization" element={<Normalization />} />
                <Route path="transactions" element={<Transactions />} />
              </Route>
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </DatabaseProvider>
  );
}
