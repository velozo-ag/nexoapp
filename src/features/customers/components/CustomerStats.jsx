import React from 'react';
import { Users, AlertCircle, Wallet, TrendingUp } from 'lucide-react';
import { Card } from '../../../components/ui/Card';

const StatCard = ({ title, value, subtext, icon: Icon, color }) => (
  <Card className="flex items-center gap-4 p-4 border-l-4 border-l-transparent hover:border-l-electric transition-all group">
    <div className={`p-3 rounded-xl bg-slate-50 text-slate-400 group-hover:bg-${color}-50 group-hover:text-${color}-600 transition-colors`}>
      <Icon size={24} />
    </div>
    <div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{title}</p>
      <h3 className="text-2xl font-black text-titanium-dark">{value}</h3>
      {subtext && <p className={`text-[10px] font-bold text-${color}-600`}>{subtext}</p>}
    </div>
  </Card>
);

export const CustomerStats = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <StatCard 
        title="Total Clientes" 
        value="142" 
        subtext="+5 este mes"
        icon={Users} 
        color="blue"
      />
      <StatCard 
        title="Saldo en la Calle" 
        value="$854,200" 
        subtext="Deuda total activa"
        icon={Wallet} 
        color="amber"
      />
      <StatCard 
        title="Cuentas Vencidas" 
        value="8" 
        subtext="Requieren gestión"
        icon={AlertCircle} 
        color="rose"
      />
      <StatCard 
        title="Recaudado (Mes)" 
        value="$120,500" 
        subtext="Cobros de Ctas. Ctes."
        icon={TrendingUp} 
        color="emerald"
      />
    </div>
  );
};