import React from 'react';
import { Card } from '../../../components/ui/Card';
import { TrendingUp, Ticket, Clock, CreditCard } from 'lucide-react';

const StatItem = ({ label, value, icon: Icon, color }) => (
    <div className="flex items-center gap-3 p-4 border-r border-slate-100 last:border-r-0 flex-1">
        <div className={`p-2.5 rounded-xl ${color} bg-opacity-10`}>
            <Icon size={18} className={color.replace('bg-', 'text-')} />
        </div>
        <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{label}</p>
            <p className="text-lg font-black text-titanium-dark leading-tight">{value}</p>
        </div>
    </div>
);

export const SalesStats = () => {
    return (
        <Card className="flex flex-col md:flex-row p-0 overflow-hidden mb-6">
            <StatItem label="Ventas Hoy" value="$124,500" icon={TrendingUp} color="bg-emerald-500" />
            <StatItem label="Tickets Emitidos" value="48" icon={Ticket} color="bg-blue-500" />
            <StatItem label="Ticket Promedio" value="$2,593" icon={CreditCard} color="bg-indigo-500" />
            <StatItem label="Hora Pico" value="18:00 - 19:00" icon={Clock} color="bg-amber-500" />
        </Card>
    );
};