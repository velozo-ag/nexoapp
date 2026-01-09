import React from 'react';
import { Plus } from 'lucide-react';
import { Card } from '../../../components/ui/Card'; // Ajusta la ruta según tu estructura

export const ProductCard = ({ product, onAdd }) => {
  return (
    <Card 
      className="group relative cursor-pointer hover:border-electric/50 transition-all p-3 flex flex-col h-full overflow-hidden"
      onClick={() => onAdd(product)}
    >
      {/* Imagen / Placeholder */}
      <div className="aspect-square bg-surface-dim rounded-xl mb-3 flex items-center justify-center relative overflow-hidden">
        {product.image ? (
           <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        ) : (
           <span className="text-2xl font-black text-slate-200 uppercase">{product.name.substring(0, 2)}</span>
        )}
        
        {/* Overlay Hover */}
        <div className="absolute inset-0 bg-electric/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
           <div className="bg-white p-2 rounded-full shadow-lg text-electric transform scale-0 group-hover:scale-100 transition-transform duration-300">
              <Plus size={24} strokeWidth={3} />
           </div>
        </div>
      </div>

      {/* Info */}
      <div className="mt-auto">
        <h3 className="font-bold text-sm text-titanium-dark truncate leading-tight">{product.name}</h3>
        <p className="text-[10px] text-slate-400 mb-1">{product.sku}</p>
        <div className="flex justify-between items-center">
           <span className="font-black text-electric text-lg">${product.price}</span>
           <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">
             {product.stock} un.
           </span>
        </div>
      </div>
    </Card>
  );
};