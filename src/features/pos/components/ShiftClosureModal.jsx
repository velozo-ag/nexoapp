import React, { useState } from 'react';
import { X, Save, Calculator, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Button } from '../../../components/ui/Button';

export const ShiftClosureModal = ({ isOpen, onClose }) => {
  const [countedCash, setCountedCash] = useState('');
  const [step, setStep] = useState(1); // 1: Conteo, 2: Resumen

  if (!isOpen) return null;

  // Mock: Lo que el sistema espera (en un futuro vendrá del backend)
  const SYSTEM_EXPECTED = {
    cash: 45200,
    card: 32500,
    transfer: 12000
  };

  const cashDiff = (parseFloat(countedCash) || 0) - SYSTEM_EXPECTED.cash;
  const isPerfect = cashDiff === 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        
        {/* Header */}
        <div className="bg-titanium-dark p-6 flex justify-between items-center">
          <div>
            <h3 className="text-lg font-black text-white flex items-center gap-2">
               <Calculator size={20} className="text-electric"/> Cierre de Turno
            </h3>
            <p className="text-xs text-slate-400">Turno Actual • Cajero: Admin</p>
          </div>
          <button onClick={onClose}><X size={20} className="text-slate-400 hover:text-white"/></button>
        </div>

        {step === 1 ? (
            /* PASO 1: CONTEO */
            <div className="p-6 space-y-6">
                <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl flex gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg h-fit text-blue-600"><AlertTriangle size={20}/></div>
                    <div>
                        <p className="text-sm font-bold text-blue-800">Arqueo de Caja</p>
                        <p className="text-xs text-blue-600/80">Ingresa el total de efectivo físico que tienes en el cajón.</p>
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Efectivo Real</label>
                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                        <input 
                            type="number" 
                            className="w-full pl-8 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl text-2xl font-black text-titanium-dark focus:ring-2 focus:ring-electric/20 outline-none" 
                            placeholder="0.00"
                            value={countedCash}
                            onChange={(e) => setCountedCash(e.target.value)}
                            autoFocus
                        />
                    </div>
                </div>

                <Button 
                    onClick={() => setStep(2)} 
                    className="w-full h-12 text-base shadow-glow-blue bg-electric hover:bg-electric-light"
                    disabled={!countedCash}
                >
                    Continuar
                </Button>
            </div>
        ) : (
            /* PASO 2: RESULTADO */
            <div className="p-6 space-y-6">
                <div className={`text-center p-6 rounded-2xl border-2 border-dashed ${isPerfect ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}`}>
                    <div className={`mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2 ${isPerfect ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                        {isPerfect ? <CheckCircle2 size={24}/> : <AlertTriangle size={24}/>}
                    </div>
                    <h4 className={`text-lg font-black ${isPerfect ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {isPerfect ? 'Caja Perfecta' : 'Diferencia Detectada'}
                    </h4>
                    {!isPerfect && (
                        <p className="text-2xl font-black text-rose-600 mt-1">
                            {cashDiff > 0 ? '+' : ''}{cashDiff.toLocaleString()}
                        </p>
                    )}
                </div>

                <div className="bg-slate-50 rounded-xl p-4 space-y-2 text-sm">
                    <div className="flex justify-between border-b border-slate-200 pb-2">
                        <span className="text-slate-500">Esperado (Sistema)</span>
                        <span className="font-bold text-titanium-dark">${SYSTEM_EXPECTED.cash.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between pt-1">
                        <span className="text-slate-500">Tu Conteo</span>
                        <span className="font-bold text-titanium-dark">${parseFloat(countedCash).toLocaleString()}</span>
                    </div>
                </div>

                <div className="flex gap-3">
                    <Button variant="ghost" onClick={() => setStep(1)} className="flex-1">Recontar</Button>
                    <Button onClick={onClose} className="flex-1 bg-titanium-dark hover:bg-black text-white shadow-lg">
                        <Save size={18} className="mr-2"/> Cerrar Turno
                    </Button>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};