import React from 'react';
import { X, Printer, Mail, Share2, CreditCard, Banknote, Smartphone } from 'lucide-react';
import { Button } from '../../../components/ui/Button';

// Icono dinámico según método de pago
const PaymentIcon = ({ method }) => {
  switch(method) {
    case 'Efectivo': return <Banknote size={14} className="text-emerald-600"/>;
    case 'Tarjeta': return <CreditCard size={14} className="text-indigo-600"/>;
    case 'Transferencia': return <Smartphone size={14} className="text-blue-600"/>;
    default: return <Banknote size={14}/>;
  }
};

export const TicketDetailModal = ({ isOpen, onClose, sale }) => {
  if (!isOpen || !sale) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header del Modal (Acciones) */}
        <div className="bg-slate-50 border-b border-slate-100 p-4 flex justify-between items-center shrink-0">
          <h3 className="font-bold text-slate-500 text-sm">Detalle de Venta</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full text-slate-400 transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* TICKET VISUAL (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-6 bg-white custom-scrollbar">
          
          {/* 1. Cabecera del Ticket */}
          <div className="text-center mb-6">
            <div className="w-12 h-12 bg-electric rounded-xl mx-auto flex items-center justify-center mb-3 text-white font-black text-xl">
              N
            </div>
            <h2 className="font-black text-xl text-titanium-dark">Nexo Market</h2>
            <p className="text-xs text-slate-400 font-medium">Sucursal Central • Av. Libertador 1234</p>
            <p className="text-xs text-slate-400">CUIT: 30-12345678-9</p>
          </div>

          <div className="border-t border-b border-dashed border-slate-200 py-3 mb-4 flex justify-between text-xs text-slate-500">
            <span>Ticket <span className="font-mono text-slate-700">#{sale.id}</span></span>
            <span>{sale.date} • {sale.time}</span>
          </div>

          {/* 2. Lista de Productos */}
          <div className="space-y-3 mb-6">
            {sale.items.map((item, idx) => (
              <div key={idx} className="flex justify-between text-sm group">
                <div className="flex gap-2">
                   <span className="font-bold text-slate-400 w-6">{item.qty}x</span>
                   <span className="text-slate-700 font-medium group-hover:text-electric transition-colors">{item.name}</span>
                </div>
                <span className="font-bold text-titanium-dark">${item.total.toLocaleString()}</span>
              </div>
            ))}
          </div>

          {/* 3. Totales */}
          <div className="border-t border-slate-100 pt-4 space-y-2">
            <div className="flex justify-between text-xs text-slate-500">
              <span>Subtotal</span>
              <span>${(sale.total * 0.79).toLocaleString(undefined, {maximumFractionDigits:0})}</span>
            </div>
            <div className="flex justify-between text-xs text-slate-500">
              <span>IVA (21%)</span>
              <span>${(sale.total * 0.21).toLocaleString(undefined, {maximumFractionDigits:0})}</span>
            </div>
            <div className="flex justify-between items-center text-lg font-black text-titanium-dark pt-2">
              <span>TOTAL</span>
              <span>${sale.total.toLocaleString()}</span>
            </div>
          </div>

          {/* 4. Info de Pago y Cliente */}
          <div className="mt-6 bg-slate-50 rounded-xl p-3 text-xs space-y-2">
             <div className="flex justify-between items-center">
                <span className="text-slate-400 font-bold uppercase">Método de Pago</span>
                <span className="flex items-center gap-1.5 font-bold text-slate-700 bg-white px-2 py-1 rounded shadow-sm border border-slate-100">
                   <PaymentIcon method={sale.method} /> {sale.method}
                </span>
             </div>
             <div className="flex justify-between items-center">
                <span className="text-slate-400 font-bold uppercase">Cliente</span>
                <span className="font-bold text-slate-700">{sale.client}</span>
             </div>
             <div className="flex justify-between items-center">
                <span className="text-slate-400 font-bold uppercase">Cajero</span>
                <span className="font-bold text-slate-700">{sale.cashier}</span>
             </div>
          </div>
        </div>

        {/* Footer (Botones de Acción) */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex gap-2">
           <Button variant="outline" className="flex-1 gap-2 text-xs h-10 border-slate-200 text-slate-600">
             <Mail size={14}/> Email
           </Button>
           <Button className="flex-1 gap-2 text-xs h-10 shadow-glow-blue">
             <Printer size={14}/> Reimprimir
           </Button>
        </div>

      </div>
    </div>
  );
};