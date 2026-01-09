import React from 'react';
import { X, ArrowUpRight, ArrowDownLeft, User } from 'lucide-react';

export const HistoryModal = ({ isOpen, onClose, product }) => {
  if (!isOpen || !product) return null;

  // Mock data de movimientos
  const MOVEMENTS = [
    { id: 1, date: '12/10/2023 10:30', type: 'in', reason: 'Compra Proveedor', quantity: 50, user: 'Admin', balance: 50 },
    { id: 2, date: '12/10/2023 14:15', type: 'out', reason: 'Venta #1023', quantity: 2, user: 'Caja 1', balance: 48 },
    { id: 3, date: '13/10/2023 09:00', type: 'out', reason: 'Merma (Rotura)', quantity: 1, user: 'Admin', balance: 47 },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-slate-100 bg-slate-50/50">
          <div>
            <h3 className="text-lg font-black text-titanium-dark">Historial de Movimientos</h3>
            <p className="text-sm text-slate-500">Producto: <span className="font-bold text-electric">{product.name}</span></p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-400 hover:text-slate-600">
            <X size={20} />
          </button>
        </div>

        {/* Tabla Kardex */}
        <div className="max-h-[400px] overflow-y-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs font-bold text-slate-500 uppercase sticky top-0">
              <tr>
                <th className="p-4">Fecha</th>
                <th className="p-4">Movimiento</th>
                <th className="p-4">Motivo</th>
                <th className="p-4 text-center">Cant.</th>
                <th className="p-4 text-right">Saldo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOVEMENTS.map((mov) => (
                <tr key={mov.id} className="hover:bg-slate-50/50">
                  <td className="p-4 text-slate-500 font-mono text-xs">{mov.date}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-bold ${
                      mov.type === 'in' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                    }`}>
                      {mov.type === 'in' ? <ArrowDownLeft size={12}/> : <ArrowUpRight size={12}/>}
                      {mov.type === 'in' ? 'Entrada' : 'Salida'}
                    </span>
                  </td>
                  <td className="p-4">
                    <p className="font-medium text-slate-700">{mov.reason}</p>
                    <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-0.5">
                      <User size={10} /> {mov.user}
                    </div>
                  </td>
                  <td className={`p-4 text-center font-bold ${mov.type === 'in' ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {mov.type === 'in' ? '+' : '-'}{mov.quantity}
                  </td>
                  <td className="p-4 text-right font-mono font-bold text-titanium-dark">
                    {mov.balance}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};