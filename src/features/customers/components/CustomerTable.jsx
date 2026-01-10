import React from 'react';
import { MessageCircle, Eye, MoreVertical, Phone } from 'lucide-react';

export const CustomerTable = ({ customers, onSelect }) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm bg-white">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-100 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
            <th className="p-4">Cliente</th>
            <th className="p-4">Contacto</th>
            <th className="p-4 text-center">Estado</th>
            <th className="p-4 text-right">Saldo Deudor</th>
            <th className="p-4 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          {customers.map((c) => (
            <tr key={c.id} className="group hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0">
              
              {/* Nombre e ID */}
              <td className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center text-xs font-black text-slate-500">
                    {c.name.substring(0,2).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold text-titanium-dark">{c.name}</p>
                    <p className="text-[10px] text-slate-400">DNI: {c.dni || 'No registrado'}</p>
                  </div>
                </div>
              </td>

              {/* Contacto */}
              <td className="p-4">
                 <div className="flex flex-col text-xs">
                    <span className="font-medium text-slate-600 flex items-center gap-1">
                        <Phone size={10}/> {c.phone}
                    </span>
                    <span className="text-slate-400">{c.email}</span>
                 </div>
              </td>

              {/* Estado (Semáforo) */}
              <td className="p-4 text-center">
                 {c.debt > 0 ? (
                    <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded-full text-[10px] font-bold uppercase">
                        Con Deuda
                    </span>
                 ) : (
                    <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full text-[10px] font-bold uppercase">
                        Al Día
                    </span>
                 )}
              </td>

              {/* Saldo Deudor (Lo importante) */}
              <td className="p-4 text-right">
                 <span className={`font-black text-base ${c.debt > 0 ? 'text-rose-600' : 'text-slate-400'}`}>
                    ${c.debt.toLocaleString()}
                 </span>
                 {c.debt > 0 && <p className="text-[9px] font-bold text-slate-400">Vence: 15/10</p>}
              </td>

              {/* Acciones */}
              <td className="p-4 text-right">
                 <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 text-emerald-600 bg-emerald-50 rounded-lg hover:bg-emerald-100" title="WhatsApp">
                        <MessageCircle size={16}/>
                    </button>
                    <button 
                        onClick={() => onSelect(c)}
                        className="p-2 text-electric bg-electric/10 rounded-lg hover:bg-electric/20" 
                        title="Ver Cuenta Corriente"
                    >
                        <Eye size={16}/>
                    </button>
                 </div>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};