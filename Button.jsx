import React from 'react';
import { cn } from '../lib/utils';

export function Button({ className, variant = "default", size="default", children, ...props }) {
  const baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-full font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50";
  
  const variants = {
    default: "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/30",
    glass: "glass hover:bg-white/50 dark:hover:bg-slate-800/50",
    ghost: "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300",
    destructive: "bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/30",
    outline: "border-2 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
  };

  const sizes = {
    default: "h-11 px-6 py-2",
    sm: "h-9 rounded-full px-4 text-xs",
    lg: "h-12 rounded-full px-8 text-lg",
    icon: "h-11 w-11"
  };

  return (
    <button 
      className={cn(baseStyles, variants[variant], sizes[size], className)} 
      {...props}
    >
      {children}
    </button>
  );
}
