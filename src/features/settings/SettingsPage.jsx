import React, { useState } from 'react';
import { Store, Users, Printer, Lock } from 'lucide-react';
import { GeneralSettings } from './components/GeneralSettings';
import { TeamSettings } from './components/TeamSettings';
import { DeviceSettings } from './components/DeviceSettings';

const TABS = [
  { id: 'general', label: 'General', icon: Store },
  { id: 'team', label: 'Equipo', icon: Users },
  { id: 'devices', label: 'Impresoras', icon: Printer },
  { id: 'security', label: 'Seguridad', icon: Lock },
];

export const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('general');

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      
      {/* Header */}
      <div>
         <h1 className="text-2xl font-black text-titanium-dark">Configuración</h1>
         <p className="text-sm text-slate-500">Preferencias generales del sistema.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
         
         {/* Navegación Lateral */}
         <div className="w-full lg:w-64 shrink-0">
            <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
               {TABS.map((tab) => (
                  <button
                     key={tab.id}
                     onClick={() => setActiveTab(tab.id)}
                     className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all whitespace-nowrap ${
                        activeTab === tab.id 
                        ? 'bg-titanium-dark text-white shadow-lg' 
                        : 'text-slate-500 hover:bg-slate-100 hover:text-titanium-dark'
                     }`}
                  >
                     <tab.icon size={18} />
                     <span className="text-sm font-bold">{tab.label}</span>
                  </button>
               ))}
            </div>
         </div>

         {/* Contenido Dinámico */}
         <div className="flex-1">
            {activeTab === 'general' && <GeneralSettings />}
            {activeTab === 'team' && <TeamSettings />}
            {activeTab === 'devices' && <DeviceSettings />}
            {activeTab === 'security' && (
               <div className="p-10 border-2 border-dashed border-slate-200 rounded-2xl text-center text-slate-400">
                  <Lock size={48} className="mx-auto mb-4 opacity-50"/>
                  <h3 className="font-bold">Zona de Seguridad</h3>
                  <p className="text-sm">Configuración de Backups y Cierre de Sesión remoto.</p>
               </div>
            )}
         </div>

      </div>

    </div>
  );
};

export default SettingsPage;