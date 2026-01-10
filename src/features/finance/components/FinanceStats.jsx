import React from 'react';
import { Wallet, Landmark, CreditCard, DollarSign } from 'lucide-react';
import { Card } from '../../../components/ui/Card';

const BalanceCard = ({ title, amount, icon: Icon, color, bg }) => (
  <Card className="flex flex-col justify-between p-5 h-28 relative overflow-hidden group">
    <div className="flex justify-between items-start z-10">
      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{title}</span>
      <div className={`p-2 rounded-lg ${bg} ${color}`}>
        <Icon size={18} />
      </div>
    </div>
    <div className="z-10">
      <h3 className="text-2xl font-black text-titanium-dark">{amount}</h3>
    </div>
    {/* Decoración */}
    <Icon className={`absolute -right-4 -bottom-4 opacity-10 ${color} group-hover:scale-125 transition-transform duration-500`} size={80} />
  </Card>
);

export const FinanceStats = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <BalanceCard 
        title="Efectivo en Caja" 
        amount="$145,200" 
        icon={Wallet} 
        color="text-emerald-600" 
        bg="bg-emerald-50" 
      />
      <BalanceCard 
        title="Banco / Transferencias" 
        amount="$850,000" 
        icon={Landmark} 
        color="text-blue-600" 
        bg="bg-blue-50" 
      />
      <BalanceCard 
        title="Tarjetas a Acreditar" 
        amount="$120,450" 
        icon={CreditCard} 
        color="text-indigo-600" 
        bg="bg-indigo-50" 
      />
      <BalanceCard 
        title="Balance Total" 
        amount="$1,115,650" 
        icon={DollarSign} 
        color="text-titanium-dark" 
        bg="bg-slate-100" 
      />
    </div>
  );
};