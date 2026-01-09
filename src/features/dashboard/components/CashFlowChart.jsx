import React, { useState } from 'react';
import { Card } from '../../../components/ui/Card';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, CartesianGrid 
} from 'recharts';

const data = [
  { name: 'Vie', ingresos: 4000, gastos: 2400 },
  { name: 'Sab', ingresos: 3000, gastos: 1398 },
  { name: 'Dom', ingresos: 2000, gastos: 9800 },
  { name: 'Lun', ingresos: 27800, gastos: 3908 },
  { name: 'Mar', ingresos: 18900, gastos: 4800 },
  { name: 'Mie', ingresos: 2390, gastos: 3800 },
  { name: 'Jue', ingresos: 3490, gastos: 4300 },
];

export const CashFlowChart = () => {
  const [mode, setMode] = useState('area');

  return (
    <Card className="h-full flex flex-col p-3">
      {/* Header en una sola línea muy compacta */}
      <div className="flex justify-between items-center mb-2 shrink-0">
        <h3 className="font-bold text-xs text-titanium-dark">Flujo de Caja (7 días)</h3>
        
        <div className="bg-slate-100 p-0.5 rounded flex text-[9px] font-bold">
            <button 
                onClick={() => setMode('area')}
                className={`px-2 py-0.5 rounded transition-all ${mode === 'area' ? 'bg-white shadow-sm text-titanium' : 'text-slate-400'}`}
            >
                Curva
            </button>
            <button 
                onClick={() => setMode('bar')}
                className={`px-2 py-0.5 rounded transition-all ${mode === 'bar' ? 'bg-white shadow-sm text-titanium' : 'text-slate-400'}`}
            >
                Barras
            </button>
        </div>
      </div>

      <div className="flex-1 w-full min-h-0 -ml-2">
        <ResponsiveContainer width="100%" height="100%">
          {mode === 'area' ? (
              <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIngresos" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 9}} dy={5} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 9}} />
                <Tooltip contentStyle={{ backgroundColor: '#1e1b2e', border: 'none', borderRadius: '4px', fontSize: '10px', padding: '4px 8px' }} />
                <Area type="monotone" dataKey="gastos" stroke="#ef4444" strokeWidth={2} fill="transparent" />
                <Area type="monotone" dataKey="ingresos" stroke="#10b981" strokeWidth={2} fill="url(#colorIngresos)" />
              </AreaChart>
          ) : (
              <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 9}} dy={5} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 9}} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '4px', fontSize: '10px' }} />
                <Bar dataKey="ingresos" fill="#10b981" radius={[2, 2, 0, 0]} barSize={16} />
                <Bar dataKey="gastos" fill="#ef4444" radius={[2, 2, 0, 0]} barSize={16} />
              </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </Card>
  );
};