import React from 'react';
import { DollarSign, TrendingUp, Activity } from 'lucide-react';
import { Card } from '../../../components/ui/Card';

const KpiCard = ({ title, amount, subtext, icon: Icon, colorClass, iconBgClass }) => (
  <Card className="flex items-center justify-between p-4 h-24 border-l-4 border-l-transparent hover:border-l-electric transition-all shadow-sm hover:shadow-md group">
    <div className="flex flex-col justify-center">
      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">{title}</span>
      <div className="flex items-baseline gap-2">
         <h3 className="text-2xl font-black text-titanium-dark">{amount}</h3>
         {subtext && <span className={`text-[10px] font-bold ${colorClass.split(' ')[0]}`}>{subtext}</span>}
      </div>
    </div>
    <div className={`p-2.5 rounded-xl ${iconBgClass} ${colorClass} group-hover:scale-110 transition-transform`}>
      <Icon size={20} />
    </div>
  </Card>
);

export const KpiGrid = () => {
  return (
    // NOTA: Este grid se adaptará al contenedor padre (col-span-9)
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 h-full">
      <KpiCard 
        title="Ingresos" 
        amount="$803k" 
        subtext="+12%"
        icon={DollarSign} 
        colorClass="text-emerald-600" 
        iconBgClass="bg-emerald-50"
      />
      <KpiCard 
        title="Gastos" 
        amount="$36k" 
        subtext="-2.4%"
        icon={TrendingUp} 
        colorClass="text-rose-600" 
        iconBgClass="bg-rose-50"
      />
      <KpiCard 
        title="Ganancia Neta" 
        amount="$766k" 
        icon={Activity} 
        colorClass="text-indigo-600" 
        iconBgClass="bg-indigo-50"
      />
    </div>
  );
};