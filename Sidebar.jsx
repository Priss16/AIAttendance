import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { LogOut, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export function Sidebar({ links }) {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(true);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <motion.div 
      initial={false}
      animate={{ width: expanded ? 260 : 88 }}
      className="glass rounded-3xl p-4 flex flex-col h-full shadow-2xl relative z-10 transition-all duration-300 mr-2 md:mr-6 shrink-0"
    >
      <button 
        onClick={() => setExpanded(!expanded)}
        className="absolute -right-3 top-8 bg-blue-600 text-white rounded-full p-1.5 shadow-lg hover:bg-blue-700 z-50 border-2 border-white dark:border-slate-900 transition-transform hover:scale-110"
      >
        {expanded ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
      </button>

      <div className={cn("mb-8 mt-4 transition-all duration-300", expanded ? "px-4" : "px-0 flex justify-center")}>
        {expanded ? (
          <h2 className="text-xl font-extrabold tracking-tight text-gradient">NexusAI</h2>
        ) : (
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg ring-2 ring-white/20">
            N
          </div>
        )}
      </div>

      <nav className="flex-1 space-y-3">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            title={!expanded ? link.label : undefined}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 py-3 rounded-2xl transition-all duration-200 font-medium overflow-hidden whitespace-nowrap group",
                expanded ? "px-4" : "justify-center px-0 w-12 h-12 mx-auto",
                isActive 
                  ? "bg-blue-500/15 text-blue-600 dark:text-blue-400 shadow-inner neumorph dark:neumorph border-l-4 border-blue-600" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/50 hover:scale-[1.02]"
              )
            }
          >
            <div className={cn("flex-shrink-0 transition-transform", !expanded && "group-hover:scale-110")}>
              {link.icon}
            </div>
            <motion.span 
              initial={false}
              animate={{ opacity: expanded ? 1 : 0, width: expanded ? "auto" : 0, display: expanded ? "block" : "none" }}
              className="overflow-hidden whitespace-nowrap"
            >
              {link.label}
            </motion.span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-4 border-t border-slate-200/20 dark:border-slate-700/50">
        <button 
          onClick={handleLogout}
          title={!expanded ? "Logout" : undefined}
          className={cn(
            "flex items-center gap-3 py-3 rounded-2xl text-red-500 hover:bg-red-500/10 hover:scale-105 transition-all font-medium overflow-hidden whitespace-nowrap group",
            expanded ? "w-full px-4" : "justify-center w-12 h-12 mx-auto px-0"
          )}
        >
          <LogOut size={20} className="flex-shrink-0 group-hover:-translate-x-1 transition-transform" />
          <motion.span 
            initial={false}
            animate={{ opacity: expanded ? 1 : 0, width: expanded ? "auto" : 0, display: expanded ? "block" : "none" }}
          >
            Logout
          </motion.span>
        </button>
      </div>
    </motion.div>
  );
}
