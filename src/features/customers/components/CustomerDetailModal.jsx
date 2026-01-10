import React, { useState } from 'react';
import { X, MessageCircle, DollarSign, History, ArrowDownLeft, ShoppingCart } from 'lucide-react';
import { Button } from '../../../components/ui/Button';

export const CustomerDetailModal = ({ isOpen, onClose, customer }) => {
  if (!isOpen || !customer) return null;

  // Mock de movimientos de la cuenta corriente
  const MOVEMENTS = [
    { id: 1, date: '10/10/2026', concept: 'Pago a Cuenta (Efectivo)', type: 'payment', amount: 5000, balance: 12500 },
    { id: 2, date: '08/10/2026', concept: 'Compra #1024 (Fiado)', type: 'purchase', amount: 8500, balance: 17500 },
    { id: 3, date: '01/10/2026', concept: 'Compra #1001 (Fiado)', type: 'purchase', amount: 9000, balance: 9000 },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* HEADER: Perfil y Deuda Total */}
        <div className="bg-slate-900 p-6 text-white shrink-0 relative overflow-hidden">
            {/* Decoración de fondo */}
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-electric rounded-full opacity-20 blur-3xl"></div>
            
            <div className="flex justify-between items-start relative z-10">
                <div className="flex gap-4 items-center">
                    <div className="w-16 h-16 rounded-full bg-white text-slate-900 flex items-center justify-center text-xl font-black shadow-lg">
                        {customer.name.substring(0,2).toUpperCase()}
                    </div>
                    <div>
                        <h2 className="text-xl font-bold">{customer.name}</h2>
                        <div className="flex gap-4 text-slate-400 text-xs mt-1">
                            <span>{customer.phone}</span>
                            <span>•</span>
                            <span>Límite: $50.000</span>
                        </div>
                    </div>
                </div>
                <button onClick={onClose} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                    <X size={20} />
                </button>
            </div>

            {/* Gran Total Deuda */}
            <div className="mt-6 flex justify-between items-end">
                <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Saldo Deudor Actual</p>
                    <p className="text-4xl font-black text-white">${customer.debt.toLocaleString()}</p>
                </div>
                <div className="flex gap-2">
                    <Button className="bg-emerald-500 hover:bg-emerald-600 text-white border-0 shadow-lg shadow-emerald-900/50">
                        <MessageCircle size={16} className="mr-2"/> Recordar Pago
                    </Button>
                </div>
            </div>
        </div>

        {/* BODY: Historial */}
        <div className="flex-1 overflow-y-auto bg-slate-50 p-6 custom-scrollbar">
            <h3 className="text-sm font-black text-titanium-dark mb-4 flex items-center gap-2">
                <History size={16} className="text-slate-400"/> Movimientos Recientes
            </h3>
            
            <div className="space-y-3">
                {MOVEMENTS.map((mov) => (
                    <div key={mov.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex justify-between items-center group hover:border-slate-300 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className={`p-2 rounded-lg ${mov.type === 'payment' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                                {mov.type === 'payment' ? <ArrowDownLeft size={20}/> : <ShoppingCart size={20}/>}
                            </div>
                            <div>
                                <p className="font-bold text-titanium-dark text-sm">{mov.concept}</p>
                                <p className="text-xs text-slate-400">{mov.date}</p>
                            </div>
                        </div>
                        <div className="text-right">
                             <p className={`font-black text-sm ${mov.type === 'payment' ? 'text-emerald-600' : 'text-rose-600'}`}>
                                {mov.type === 'payment' ? '-' : '+'}${mov.amount.toLocaleString()}
                             </p>
                             <p className="text-[10px] text-slate-400 font-bold">Saldo: ${mov.balance.toLocaleString()}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* FOOTER: Botón de Pago */}
        <div className="p-4 bg-white border-t border-slate-200 shrink-0">
            <Button className="w-full h-12 text-base shadow-glow-blue bg-electric hover:bg-electric-light">
                <DollarSign size={20} className="mr-2"/> Registrar Pago / Entrega
            </Button>
        </div>

      </div>
    </div>
  );
};