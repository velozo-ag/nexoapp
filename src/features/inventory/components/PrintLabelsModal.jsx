import React from 'react';
import { X, Printer, FileText } from 'lucide-react';
import { Button } from '../../../components/ui/Button';

export const PrintLabelsModal = ({ isOpen, onClose, selectedCount }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-lg font-black text-titanium-dark">Imprimir Etiquetas</h3>
          <p className="text-sm text-slate-500">Se generarán etiquetas para <span className="font-bold text-electric">{selectedCount} productos</span> seleccionados.</p>
        </div>

        <div className="p-6 flex gap-6">
          {/* Preview Visual */}
          <div className="w-1/2 bg-slate-100 rounded-xl p-4 flex items-center justify-center">
            <div className="bg-white p-3 shadow-md rounded border border-slate-200 w-32 text-center">
              <p className="text-[10px] font-bold truncate">Coca Cola 2.5L</p>
              <div className="h-10 bg-black my-1 w-full opacity-80"></div>
              <p className="text-xs font-black">$1,200</p>
            </div>
          </div>

          {/* Opciones */}
          <div className="w-1/2 space-y-4">
             <div>
               <label className="text-xs font-bold text-slate-500 uppercase">Formato Papel</label>
               <select className="w-full mt-1 p-2 border border-slate-200 rounded-lg text-sm bg-white">
                 <option>A4 (30 etiquetas)</option>
                 <option>Rollo Térmico (50mm)</option>
                 <option>Carta</option>
               </select>
             </div>
             <div>
               <label className="text-xs font-bold text-slate-500 uppercase">Incluir</label>
               <div className="space-y-2 mt-1">
                 <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded text-electric focus:ring-electric" /> Precio
                 </label>
                 <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded text-electric focus:ring-electric" /> Nombre
                 </label>
               </div>
             </div>
          </div>
        </div>

        <div className="p-4 border-t border-slate-100 flex justify-end gap-3">
           <Button variant="ghost" onClick={onClose}>Cancelar</Button>
           <Button className="shadow-glow-blue gap-2">
             <Printer size={18}/> Imprimir PDF
           </Button>
        </div>
      </div>
    </div>
  );
};