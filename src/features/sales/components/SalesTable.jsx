import React from 'react';
import { Eye, AlertCircle, CheckCircle2, XCircle, CreditCard, Banknote, Smartphone } from 'lucide-react';

const StatusBadge = ({ status }) => {
  const styles = {
    completed: 'bg-emerald-100 text-emerald-700',
    pending: 'bg-amber-100 text-amber-700', // Fiado / Cuenta Corriente
    canceled: 'bg-rose-100 text-rose-700',
  };

  const labels = {
    completed: 'Completado',
    pending: 'Pendiente',
    canceled: 'Anulado',
  };

  const icons = {
    completed: <CheckCircle2 size={10} />,
    pending: <AlertCircle size={10} />,
    canceled: <XCircle size={10} />,
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${styles[status] || styles.completed}`}>
      {icons[status]} {labels[status]}
    </span>
  );
};

const MethodIcon = ({ method }) => {
    switch(method) {
        case 'Efectivo': return <div title="Efectivo" className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg"><Banknote size={16}/></div>;
        case 'Tarjeta': return <div title="Tarjeta" className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg"><CreditCard size={16}/></div>;
        case 'QR': return <div title="QR / Transferencia" className="p-1.5 bg-blue-50 text-blue-600 rounded-lg"><Smartphone size={16}/></div>;
        default: return <span className="text-xs font-bold text-slate-400">{method}</span>;
    }
};

export const SalesTable = ({ sales, onViewDetail }) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm bg-white">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-100 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
            <th className="p-4">ID Transacción</th>
            <th className="p-4">Cliente</th>
            <th className="p-4 text-center">Pago</th>
            <th className="p-4 text-right">Total</th>
            <th className="p-4 text-center">Estado</th>
            <th className="p-4 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          {sales.map((sale) => (
            <tr key={sale.id} className="group hover:bg-indigo-50/30 transition-colors even:bg-slate-50/50 border-b border-slate-100 last:border-0">
              {/* ID & Fecha */}
              <td className="p-4">
                 <div>
                    <span className="font-mono font-bold text-slate-700">#{sale.id}</span>
                    <p className="text-[10px] text-slate-400 mt-0.5">{sale.date} • {sale.time}</p>
                 </div>
              </td>

              {/* Cliente */}
              <td className="p-4">
                 <div className="font-bold text-titanium-dark">{sale.client}</div>
                 {sale.client !== 'Consumidor Final' && (
                    <span className="text-[9px] font-bold text-electric bg-electric/10 px-1.5 rounded">Registrado</span>
                 )}
              </td>

              {/* Metodo Pago */}
              <td className="p-4 text-center">
                 <div className="flex justify-center">
                    <MethodIcon method={sale.method} />
                 </div>
              </td>

              {/* Total */}
              <td className="p-4 text-right">
                 <span className="font-black text-titanium-dark">${sale.total.toLocaleString()}</span>
              </td>

              {/* Estado */}
              <td className="p-4 text-center">
                 <StatusBadge status={sale.status} />
              </td>

              {/* Acciones */}
              <td className="p-4 text-right">
                 <button 
                    onClick={() => onViewDetail(sale)}
                    className="p-2 text-slate-400 hover:text-electric hover:bg-electric/10 rounded-lg transition-all"
                    title="Ver Detalle"
                 >
                    <Eye size={18} />
                 </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};