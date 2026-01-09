import React from 'react';
import { Edit2, MoreVertical, History, AlertTriangle } from 'lucide-react';

export const InventoryTable = ({ products, selectedIds, onToggleSelect, onOpenHistory, onOpenAdjust }) => {
  
  const isAllSelected = products.length > 0 && selectedIds.length === products.length;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm bg-white pb-20"> {/* pb-20 para dar espacio a la barra flotante */}
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-100 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
            <th className="p-4 w-10">
              <input 
                type="checkbox" 
                className="rounded border-slate-300 text-electric focus:ring-electric w-4 h-4 cursor-pointer"
                checked={isAllSelected}
                onChange={() => onToggleSelect('all')}
              />
            </th>
            <th className="p-4">Producto / Proveedor</th>
            <th className="p-4">SKU</th>
            <th className="p-4 text-right">Precio</th>
            <th className="p-4 text-center">Stock</th>
            <th className="p-4 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          {products.map((product) => (
            <tr key={product.id} className={`group border-b border-slate-100 last:border-0 hover:bg-indigo-50/30 transition-colors ${selectedIds.includes(product.id) ? 'bg-indigo-50/40' : 'even:bg-slate-50/50'}`}>
              <td className="p-4">
                <input 
                  type="checkbox" 
                  className="rounded border-slate-300 text-electric focus:ring-electric w-4 h-4 cursor-pointer"
                  checked={selectedIds.includes(product.id)}
                  onChange={() => onToggleSelect(product.id)}
                />
              </td>
              <td className="p-4">
                <div>
                  <p className="font-bold text-titanium-dark">{product.name}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide text-electric/80 mt-0.5">
                    Prov: {product.provider || 'Sin Asignar'}
                  </p>
                </div>
              </td>
              <td className="p-4 font-mono text-xs text-slate-500">{product.sku}</td>
              <td className="p-4 text-right font-black text-titanium-dark">${product.price}</td>
              <td className="p-4 text-center">
                 <span className={`font-bold ${product.stock < 10 ? 'text-rose-500' : 'text-slate-700'}`}>{product.stock}</span>
              </td>
              <td className="p-4 text-right">
                <div className="flex items-center justify-end gap-1 opacity-100">
                  <button 
                    onClick={() => onOpenHistory(product)}
                    className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg tooltip-trigger" 
                    title="Ver Historial"
                  >
                    <History size={16} />
                  </button>
                  <button 
                    onClick={() => onOpenAdjust(product)}
                    className="p-1.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg" 
                    title="Ajuste Rápido"
                  >
                    <AlertTriangle size={16} />
                  </button>
                  <button className="p-1.5 text-slate-400 hover:text-electric hover:bg-electric/10 rounded-lg">
                    <Edit2 size={16} />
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