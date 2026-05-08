import { useEffect } from 'react';
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuthStore } from '../store/auth';
import { LogOut, LayoutDashboard, CheckSquare, LayoutGrid, BarChart3 } from 'lucide-react';
import { useMutation } from '@apollo/client';
import { TRACK_PAGE_VIEW } from '../graphql/queries';

import { motion, AnimatePresence } from 'framer-motion';

export const Layout = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [trackView] = useMutation(TRACK_PAGE_VIEW);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  useEffect(() => {
    // Analytics tracking for every page view
    trackView({ variables: { path: location.pathname } }).catch(console.error);
  }, [location.pathname, trackView]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <CheckSquare className="text-indigo-500" />
            Taskify
          </h1>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-2">
          <Link 
            to="/" 
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
              location.pathname === '/' ? 'bg-indigo-600 text-white font-bold' : 'hover:bg-slate-800 hover:text-white'
            }`}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>
          
          <div className="pt-4 pb-2 px-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            Workspace
          </div>

          <Link 
            to="/" 
            className="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors hover:bg-slate-800 hover:text-white"
          >
            <LayoutGrid size={20} />
            Projects
          </Link>

          <Link 
            to="/analytics" 
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
              location.pathname === '/analytics' ? 'bg-indigo-600 text-white font-bold' : 'hover:bg-slate-800 hover:text-white'
            }`}
          >
            <BarChart3 size={20} />
            Analytics
          </Link>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center justify-between">
            <div className="text-sm">
              <p className="text-white font-medium">{user.name}</p>
              <p className="text-slate-500 text-xs">{user.email}</p>
            </div>
            <button 
              onClick={logout}
              className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400 hover:text-white"
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-slate-50">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="min-h-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};
