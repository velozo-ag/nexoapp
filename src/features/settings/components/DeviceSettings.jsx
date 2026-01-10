import React, { useState } from 'react';
import { Printer, Check } from 'lucide-react';
import { Card } from '../../../components/ui/Card';

export const DeviceSettings = () => {
  const [paperSize, setPaperSize] = useState('80mm');

  return (
    <div className="max-w-4xl space-y-6">
        
        <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                    <Printer size={24} />
                </div>
                <div>
                    <h3 className="text-lg font-black text-titanium-dark">Impresión de Tickets</h3>
                    <p className="text-sm text-slate-500">Formato y comportamiento de la impresora térmica.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Selector Visual de Tamaño */}
                <div>
                    <label className="text-xs font-bold text-slate-500 uppercase mb-3 block">Ancho del Papel</label>
                    <div className="flex gap-4">
                        <button 
                            onClick={() => setPaperSize('58mm')}
                            className={`flex-1 p-4 border-2 rounded-xl text-center transition-all ${paperSize === '58mm' ? 'border-electric bg-electric/5' : 'border-slate-200 hover:border-slate-300'}`}
                        >
                            <div className="w-8 h-12 border-2 border-dashed border-slate-400 mx-auto mb-2 bg-white"></div>
                            <p className={`font-bold text-sm ${paperSize === '58mm' ? 'text-electric' : 'text-slate-500'}`}>58mm</p>
                            <p className="text-[10px] text-slate-400">Estándar Chico</p>
                        </button>
                        
                        <button 
                            onClick={() => setPaperSize('80mm')}
                            className={`flex-1 p-4 border-2 rounded-xl text-center transition-all ${paperSize === '80mm' ? 'border-electric bg-electric/5' : 'border-slate-200 hover:border-slate-300'}`}
                        >
                            <div className="w-12 h-12 border-2 border-dashed border-slate-400 mx-auto mb-2 bg-white"></div>
                            <p className={`font-bold text-sm ${paperSize === '80mm' ? 'text-electric' : 'text-slate-500'}`}>80mm</p>
                            <p className="text-[10px] text-slate-400">Estándar Grande</p>
                        </button>
                    </div>
                </div>

                {/* Opciones Extra */}
                <div>
                    <label className="text-xs font-bold text-slate-500 uppercase mb-3 block">Preferencias</label>
                    <div className="space-y-3">
                        <label className="flex items-center justify-between p-3 bg-slate-50 rounded-xl cursor-pointer">
                            <span className="text-sm font-bold text-titanium-dark">Imprimir al Cobrar</span>
                            <div className="w-5 h-5 bg-electric rounded flex items-center justify-center text-white"><Check size={14}/></div>
                        </label>
                        <label className="flex items-center justify-between p-3 bg-slate-50 rounded-xl cursor-pointer">
                            <span className="text-sm font-bold text-titanium-dark">Abrir Cajón de Dinero</span>
                            <div className="w-5 h-5 bg-electric rounded flex items-center justify-center text-white"><Check size={14}/></div>
                        </label>
                        <label className="flex items-center justify-between p-3 bg-slate-50 rounded-xl cursor-pointer">
                            <span className="text-sm font-bold text-titanium-dark">Mostrar Logo en Ticket</span>
                            <div className="w-5 h-5 bg-slate-200 rounded"></div>
                        </label>
                    </div>
                </div>
            </div>
        </Card>

    </div>
  );
};