import React from 'react';
import { Package, AlertTriangle, DollarSign, Archive } from 'lucide-react';
import { Card } from '../../../components/ui/Card';

const StatItem = ({ label, value, icon: Icon, color, subtext }) => (
  <div className="flex items-center gap-4 p-4 border-r border-slate-100 last:border-r-0">
    <div className={`p-3 rounded-xl ${color} bg-opacity-10`}>
      <Icon size={20} className={color.replace('bg-', 'text-')} />
    </div>
    <div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</p>
      <h3 className="text-xl font-black text-titanium-dark">{value}</h3>
      {subtext && <p className="text-[10px] font-bold text-slate-400">{subtext}</p>}
    </div>
  </div>
);

export const InventoryStats = () => {
  return (
    <Card className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 p-0 overflow-hidden mb-6">
      <StatItem 
        label="Total Productos" 
        value="1,240" 
        icon={Package} 
        color="bg-blue-500" 
        subtext="+12 este mes"
      />
      <StatItem 
        label="Valor Inventario" 
        value="$4.2M" 
        icon={DollarSign} 
        color="bg-emerald-500" 
        subtext="Costo total"
      />
      <StatItem 
        label="Stock Bajo" 
        value="23" 
        icon={AlertTriangle} 
        color="bg-amber-500" 
        subtext="Requiere atención"
      />
      <StatItem 
        label="Sin Stock" 
        value="5" 
        icon={Archive} 
        color="bg-rose-500" 
        subtext="Pérdida potencial"
      />
    </Card>
  );
};