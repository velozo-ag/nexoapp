import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Card } from '../../../components/ui/Card';
import { AlertTriangle, Target, ArrowRight } from 'lucide-react';

const EXPENSES = [
  { name: 'Prov.', value: 45, color: '#6366f1' },
  { name: 'Imp.', value: 25, color: '#ec4899' }, 
  { name: 'Serv.', value: 20, color: '#0ea5e9' },
  { name: 'Alq.', value: 10, color: '#64748b' }, 
];

const STOCK = [
  { id: 1, name: 'Coca Cola 2.5L', stock: 4, min: 10 },
  { id: 2, name: 'Harina 0000', stock: 8, min: 15 },
  { id: 3, name: 'Aceite Girasol', stock: 2, min: 5 },
];

// 1. Componente Gráfico Torta
export const ExpensePieWidget = () => (
  <Card className="flex items-center p-3 relative h-full">
    <div className="w-1/2 h-full relative">
        <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                <Pie data={EXPENSES} cx="50%" cy="50%" innerRadius={30} outerRadius={50} paddingAngle={4} dataKey="value">
                    {EXPENSES.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                    ))}
                </Pie>
                <Tooltip />
            </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-xs font-black text-titanium-dark">Oct</span>
        </div>
    </div>
    <div className="w-1/2 space-y-1 pl-2">
        <h3 className="font-bold text-[10px] text-titanium-dark mb-1">Gastos</h3>
        {EXPENSES.slice(0, 3).map(e => (
            <div key={e.name} className="flex items-center gap-1.5 text-[9px] text-slate-500 font-bold">
                <span className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: e.color}}></span> 
                <span className="flex-1 truncate">{e.name}</span>
                <span>{e.value}%</span>
            </div>
        ))}
    </div>
  </Card>
);

// 2. Componente Objetivos Financieros
export const FinancialGoalsWidget = () => (
  <Card className="flex flex-col justify-center p-4 space-y-3 h-full">
    <div className="flex items-center gap-2">
        <Target className="text-electric" size={16} />
        <h3 className="font-bold text-xs text-titanium-dark">Objetivos</h3>
    </div>
    <div className="space-y-3">
        {[{l:'Límite Gastos', v:82, c:'bg-rose-500'}, {l:'Ventas', v:65, c:'bg-emerald-500'}].map((m, i) => (
            <div key={i}>
                <div className="flex justify-between text-[10px] font-bold mb-1">
                    <span className="text-slate-600">{m.l}</span>
                    <span className={m.c.replace('bg-', 'text-')}>{m.v}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div className={`${m.c} h-1.5 rounded-full`} style={{width: `${m.v}%`}}></div>
                </div>
            </div>
        ))}
    </div>
  </Card>
);

// 3. Componente Lista de Stock (Ahora reemplaza al KPI)
export const StockListWidget = () => (
  <Card className="flex flex-col p-3 h-24 border-l-4 border-l-amber-500 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-center mb-1">
        <h3 className="font-bold text-[10px] text-titanium-dark flex items-center gap-1.5 uppercase tracking-wider">
            <AlertTriangle size={12} className="text-amber-500"/> Reponer Stock
        </h3>
        <span className="text-[9px] font-bold bg-amber-100 text-amber-700 px-1.5 rounded-full">3 ítems</span>
    </div>
    
    <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar space-y-1">
        {STOCK.map(item => (
            <div key={item.id} className="flex justify-between items-center py-1 border-b border-slate-50 last:border-0">
                <span className="text-[10px] font-bold text-slate-600 truncate max-w-[120px]">{item.name}</span>
                <span className="text-[10px] font-black text-rose-500">{item.stock} u.</span>
            </div>
        ))}
    </div>
  </Card>
);