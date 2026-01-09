import React, { useState } from 'react';
import { X, Save } from 'lucide-react';
import { Button } from '../../../components/ui/Button';

export const QuickAdjustModal = ({ isOpen, onClose, product }) => {
  const [type, setType] = useState('out'); // 'in' | 'out'

  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-lg font-black text-titanium-dark">Ajuste de Stock</h3>
          <button onClick={onClose}><X size={20} className="text-slate-400" /></button>
        </div>
        
        <div className="p-6 space-y-4">
          {/* Selector Tipo */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
            <button 
              onClick={() => setType('in')}
              className={`py-2 text-sm font-bold rounded-lg transition-all ${type === 'in' ? 'bg-white shadow-sm text-emerald-600' : 'text-slate-500'}`}
            >
              + Entrada
            </button>
            <button 
              onClick={() => setType('out')}
              className={`py-2 text-sm font-bold rounded-lg transition-all ${type === 'out' ? 'bg-white shadow-sm text-rose-600' : 'text-slate-500'}`}
            >
              - Salida (Pérdida)
            </button>
          </div>

          {/* Cantidad */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Cantidad a ajustar</label>
            <input type="number" className="w-full text-2xl font-black p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-electric/20" placeholder="0" />
            <p className="text-xs text-slate-400 mt-1 text-right">Stock actual: {product.stock}</p>
          </div>

          {/* Motivo */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Motivo</label>
            <select className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:outline-none">
              {type === 'out' ? (
                <>
                  <option>Rotura / Daño</option>
                  <option>Vencimiento</option>
                  <option>Robo / Hurto</option>
                  <option>Consumo Interno</option>
                </>
              ) : (
                <>
                  <option>Compra Extraordinaria</option>
                  <option>Devolución Cliente</option>
                  <option>Ajuste de Inventario</option>
                </>
              )}
            </select>
          </div>
        </div>

        <div className="p-4 bg-slate-50 flex justify-end gap-3">
          <Button variant="ghost" onClick={onClose}>Cancelar</Button>
          <Button className={type === 'in' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-rose-600 hover:bg-rose-700'}>
            <Save size={18} className="mr-2"/> Confirmar Ajuste
          </Button>
        </div>
      </div>
    </div>
  );
};