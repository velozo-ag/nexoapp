import React from 'react';
import { cn } from '../../lib/utils';

const Badge = ({ className, variant = 'default', children, ...props }) => {
  const variants = {
    default: "bg-slate-100 text-slate-600",
    success: "bg-emerald-50 text-status-green border border-emerald-100",
    warning: "bg-orange-50 text-status-orange border border-orange-100",
    danger: "bg-red-50 text-status-red border border-red-100",
    electric: "bg-indigo-50 text-electric border border-indigo-100",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};

export { Badge };