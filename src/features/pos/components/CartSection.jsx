import React from 'react';
import { Trash2, Plus, Minus, User, CreditCard } from 'lucide-react';
import { useCartStore } from '../../../stores/useCartStore';
import { Button } from '../../../components/ui/Button';

export const CartSection = () => {
  const { cart, removeItem, updateQuantity, getTotal, clearCart } = useCartStore();
  const total = getTotal();

  return (
    <div className="h-[calc(95vh-120px)] flex flex-col bg-white rounded-2xl shadow-metal border border-slate-200 overflow-hidden sticky top-24">
      
      {/* 1. Header del Ticket */}
      <div className="p-4 border-b border-slate-100 bg-slate-50/50">
        <div className="flex justify-between items-center mb-3">
           <h3 className="font-bold text-titanium-dark">Ticket de Venta</h3>
           <button onClick={clearCart} className="text-[10px] font-bold text-red-500 hover:underline">
             Limpiar
           </button>
        </div>
        <button className="w-full py-2 border-2 border-dashed border-slate-200 rounded-xl text-xs font-bold text-slate-400 hover:border-electric hover:text-electric transition-colors flex items-center justify-center gap-2">
           <User size={14} /> Asignar Cliente (Consumidor Final)
        </button>
      </div>

      {/* 2. Lista de Productos (Scrollable) */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2 custom-scrollbar">
        {cart.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-300 space-y-2">
             <div className="p-4 bg-slate-50 rounded-full"><CreditCard size={32}/></div>
             <p className="text-sm font-medium">El carrito está vacío</p>
          </div>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="flex gap-3 p-2 group hover:bg-slate-50 rounded-lg transition-colors">
               {/* Imagen mini */}
               <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-slate-400">{item.name.substring(0,1)}</span>
               </div>
               
               {/* Detalles */}
               <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                     <p className="text-xs font-bold text-titanium-dark truncate pr-2">{item.name}</p>
                     <p className="text-xs font-black text-electric">${item.price * item.quantity}</p>
                  </div>
                  
                  <div className="flex justify-between items-center">
                     <p className="text-[10px] text-slate-400">${item.price} c/u</p>
                     
                     {/* Controles Cantidad */}
                     <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-md px-1 py-0.5 shadow-sm">
                        <button onClick={() => updateQuantity(item.id, -1)} className="p-0.5 hover:bg-slate-100 rounded"><Minus size={10} /></button>
                        <span className="text-[10px] font-bold w-3 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="p-0.5 hover:bg-slate-100 rounded"><Plus size={10} /></button>
                     </div>
                  </div>
               </div>

               {/* Borrar (visible en hover) */}
               <button 
                 onClick={() => removeItem(item.id)}
                 className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 transition-all self-center"
               >
                 <Trash2 size={14} />
               </button>
            </div>
          ))
        )}
      </div>

      {/* 3. Totales y Cobrar */}
      <div className="p-4 bg-slate-50 border-t border-slate-200">
         <div className="space-y-1 mb-4">
            <div className="flex justify-between text-xs text-slate-500">
               <span>Subtotal</span>
               <span>${total}</span>
            </div>
            <div className="flex justify-between text-xs text-slate-500">
               <span>Impuestos (0%)</span>
               <span>$0.00</span>
            </div>
            <div className="flex justify-between text-lg font-black text-titanium-dark mt-2 pt-2 border-t border-slate-200/50">
               <span>Total</span>
               <span>${total}</span>
            </div>
         </div>
         
         <Button 
            className="w-full h-12 text-base shadow-xl shadow-electric/20" 
            disabled={cart.length === 0}
         >
            Cobrar ${total}
         </Button>
      </div>
    </div>
  );
};