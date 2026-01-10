import React from 'react';
import { ArrowUpRight, ArrowDownLeft, ShoppingBag, Zap, Truck, Coffee, DollarSign } from 'lucide-react';

const CategoryIcon = ({ type, category }) => {
  if (type === 'income') return <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg"><ArrowDownLeft size={16}/></div>;
  // Iconos de gastos...
  return <div className="p-2 bg-rose-100 text-rose-600 rounded-lg"><ArrowUpRight size={16}/></div>;
};

export const MovementsTable = ({ movements }) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm bg-white">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
            <th className="p-4 w-1/3">Concepto / Fecha</th>
            <th className="p-4 text-center">Medio</th>
            {/* LAS 3 COLUMNAS CLAVE */}
            <th className="p-4 text-right text-emerald-600">Entrada</th>
            <th className="p-4 text-right text-rose-600">Salida</th>
            <th className="p-4 text-right text-slate-700">Balance</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          {movements.map((mov) => (
            <tr key={mov.id} className="group hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0">
              
              {/* Concepto y Detalles */}
              <td className="p-4">
                <div className="flex items-center gap-3">
                  <CategoryIcon type={mov.type} category={mov.category} />
                  <div>
                    <p className="font-bold text-titanium-dark">{mov.concept}</p>
                    <div className="flex gap-2 text-[10px] text-slate-400 mt-0.5">
                       <span>{mov.date} • {mov.time}</span>
                       <span className="font-bold uppercase bg-slate-100 px-1 rounded">{mov.category}</span>
                    </div>
                  </div>
                </div>
              </td>

              {/* Medio de Pago (Caja/Banco) */}
              <td className="p-4 text-center">
                 <span className="text-xs font-bold text-slate-500 border border-slate-200 px-2 py-1 rounded-lg bg-white">
                    {mov.account}
                 </span>
              </td>

              {/* COLUMNA ENTRADA */}
              <td className="p-4 text-right">
                {mov.type === 'income' ? (
                    <span className="font-black text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                        +${mov.amount.toLocaleString()}
                    </span>
                ) : (
                    <span className="text-slate-300">-</span>
                )}
              </td>

              {/* COLUMNA SALIDA */}
              <td className="p-4 text-right">
                {mov.type === 'expense' ? (
                    <span className="font-black text-rose-600 bg-rose-50 px-2 py-1 rounded-md">
                        -${mov.amount.toLocaleString()}
                    </span>
                ) : (
                    <span className="text-slate-300">-</span>
                )}
              </td>

              {/* COLUMNA BALANCE (Saldo Acumulado) */}
              <td className="p-4 text-right">
                <span className="font-black text-titanium-dark text-base">
                    ${mov.balance.toLocaleString()}
                </span>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};