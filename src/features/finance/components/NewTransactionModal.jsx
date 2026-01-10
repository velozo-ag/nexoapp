import React, { useState } from 'react';
import { X, ArrowUpRight, ArrowDownLeft, DollarSign, Calendar } from 'lucide-react';
import { Button } from '../../../components/ui/Button';

export const NewTransactionModal = ({ isOpen, onClose }) => {
  const [mode, setMode] = useState('expense'); // 'income' | 'expense'

  if (!isOpen) return null;

  const isExpense = mode === 'expense';
  const themeColor = isExpense ? 'rose' : 'emerald';
  const ThemeIcon = isExpense ? ArrowUpRight : ArrowDownLeft;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transition-all">
        
        {/* Header Dinámico */}
        <div className={`p-6 border-b flex justify-between items-center transition-colors duration-300 ${isExpense ? 'bg-rose-50 border-rose-100' : 'bg-emerald-50 border-emerald-100'}`}>
          <div>
             <h3 className={`text-lg font-black flex items-center gap-2 ${isExpense ? 'text-rose-700' : 'text-emerald-700'}`}>
                <ThemeIcon size={20}/> {isExpense ? 'Registrar Salida' : 'Registrar Entrada'}
             </h3>
             <p className={`text-xs font-bold ${isExpense ? 'text-rose-500' : 'text-emerald-500'}`}>
                {isExpense ? 'Gasto o Retiro de dinero' : 'Ingreso manual o Aporte'}
             </p>
          </div>
          <button onClick={onClose}><X size={20} className="text-slate-400 hover:text-slate-600"/></button>
        </div>

        {/* SWITCHER DE TIPO (Pestañas) */}
        <div className="flex p-2 bg-slate-50 border-b border-slate-100">
            <button 
                onClick={() => setMode('income')}
                className={`flex-1 py-2 text-sm font-black rounded-lg transition-all ${!isExpense ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400 hover:text-emerald-600'}`}
            >
                + INGRESO
            </button>
            <button 
                onClick={() => setMode('expense')}
                className={`flex-1 py-2 text-sm font-black rounded-lg transition-all ${isExpense ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-400 hover:text-rose-600'}`}
            >
                - SALIDA
            </button>
        </div>

        <div className="p-6 space-y-4">
            
            {/* Monto */}
            <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Monto</label>
                <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18}/>
                    <input 
                        type="number" 
                        className={`w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xl font-black text-titanium-dark focus:ring-2 outline-none transition-all ${isExpense ? 'focus:ring-rose-500/20' : 'focus:ring-emerald-500/20'}`} 
                        placeholder="0.00" 
                        autoFocus 
                    />
                </div>
            </div>

            {/* Concepto */}
            <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Concepto</label>
                <input type="text" className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-slate-400" placeholder={isExpense ? "Ej: Pago Luz" : "Ej: Cambio Inicial Caja"} />
            </div>

            <div className="grid grid-cols-2 gap-4">
                {/* Categoría Dinámica */}
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Categoría</label>
                    <select className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium outline-none">
                        {isExpense ? (
                            <>
                                <option>Proveedores</option>
                                <option>Servicios</option>
                                <option>Retiro Socio</option>
                                <option>Otros Gastos</option>
                            </>
                        ) : (
                            <>
                                <option>Aporte Capital</option>
                                <option>Cambio Chico</option>
                                <option>Venta Manual</option>
                                <option>Otros Ingresos</option>
                            </>
                        )}
                    </select>
                </div>
                {/* Billetera / Cuenta */}
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{isExpense ? 'Sale de...' : 'Entra en...'}</label>
                    <select className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium outline-none">
                        <option>Caja Chica (Efectivo)</option>
                        <option>Caja Grande (Seguridad)</option>
                        <option>Banco / Digital</option>
                    </select>
                </div>
            </div>
        </div>

        <div className="p-4 bg-slate-50 flex justify-end gap-3 border-t border-slate-100">
            <Button variant="ghost" onClick={onClose} className="text-slate-500">Cancelar</Button>
            <Button className={`${isExpense ? 'bg-rose-600 hover:bg-rose-700 shadow-rose-200' : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200'} text-white shadow-lg border-0`}>
                {isExpense ? 'Registrar Gasto' : 'Registrar Ingreso'}
            </Button>
        </div>

      </div>
    </div>
  );
};