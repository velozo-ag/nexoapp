import React from 'react';
import { Store, Upload, Save } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';

export const GeneralSettings = () => {
  return (
    <div className="max-w-4xl space-y-6">
      
      {/* Tarjeta de Perfil de Negocio */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
            <div className="p-2 bg-electric/10 text-electric rounded-lg">
                <Store size={24} />
            </div>
            <div>
                <h3 className="text-lg font-black text-titanium-dark">Perfil del Negocio</h3>
                <p className="text-sm text-slate-500">Información visible en tickets y reportes.</p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Logo Upload */}
            <div className="col-span-1 md:col-span-2 flex items-center gap-6">
                <div className="w-20 h-20 bg-slate-100 rounded-2xl flex items-center justify-center border-2 border-dashed border-slate-300 text-slate-400">
                    <Store size={32} />
                </div>
                <div>
                    <p className="text-sm font-bold text-titanium-dark mb-1">Logo del Comercio</p>
                    <p className="text-xs text-slate-500 mb-3">Recomendado: 200x200px (PNG)</p>
                    <Button variant="outline" size="sm" className="gap-2 text-xs">
                        <Upload size={14} /> Subir Imagen
                    </Button>
                </div>
            </div>

            {/* Campos */}
            <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Nombre de Fantasía</label>
                <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:ring-2 focus:ring-electric/20 outline-none" defaultValue="Nexo Market" />
            </div>

            <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Razón Social / Titular</label>
                <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none" defaultValue="Juan Pérez" />
            </div>

            <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">CUIT / RUT / ID Fiscal</label>
                <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono font-medium outline-none" defaultValue="20-12345678-9" />
            </div>

            <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Dirección / Sucursal</label>
                <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none" defaultValue="Av. Libertador 1234, CABA" />
            </div>
        </div>
      </Card>

      {/* Mensaje Ticket */}
      <Card className="p-6">
         <h3 className="text-sm font-black text-titanium-dark mb-4">Pie de Página del Ticket</h3>
         <textarea className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none h-24 resize-none" defaultValue="¡Gracias por su compra! Vuelva pronto.&#10;Conserve este ticket para cambios (30 días)." />
      </Card>

      <div className="flex justify-end">
         <Button className="bg-electric hover:bg-electric-light shadow-glow-blue gap-2">
            <Save size={18} /> Guardar Cambios
         </Button>
      </div>

    </div>
  );
};