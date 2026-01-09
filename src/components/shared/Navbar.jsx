import React from 'react';
import { 
  Search, 
  Bell, 
  HelpCircle, 
  Menu 
} from 'lucide-react';
import { Button } from '../ui/Button';

export const Navbar = ({ isSidebarOpen, onMenuClick }) => {
  return (
    <header className="h-20 px-8 flex items-center justify-between sticky top-0 z-30 bg-surface/80 backdrop-blur-md border-b border-slate-200/50 transition-all">
      
      {/* IZQUIERDA: Buscador Global Inteligente */}
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        {/* Botón menú solo visible en móvil */}
        <button onClick={onMenuClick} className="lg:hidden text-slate-500 hover:text-electric">
          <Menu size={24} />
        </button>

        <div className="relative w-full group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400 group-focus-within:text-electric transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-electric/20 focus:border-electric transition-all shadow-sm text-sm font-medium text-titanium"
            placeholder="Buscar productos, clientes, facturas (Ctrl + K)..."
          />
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <span className="text-slate-400 text-xs border border-slate-200 rounded px-1.5 py-0.5">⌘K</span>
          </div>
        </div>
      </div>

      {/* DERECHA: Utilidades */}
      <div className="flex items-center gap-2 ml-4">
        
        {/* Botón de Ayuda / Docs */}
        <button className="p-2.5 rounded-xl text-slate-400 hover:text-electric hover:bg-indigo-50 transition-colors">
          <HelpCircle size={20} />
        </button>

        {/* Notificaciones con Badge */}
        <button className="relative p-2.5 rounded-xl text-slate-400 hover:text-electric hover:bg-indigo-50 transition-colors mr-2">
          <Bell size={20} />
          <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-status-red ring-2 ring-white animate-pulse"></span>
        </button>

        {/* Separador */}
        <div className="h-8 w-px bg-slate-200 mx-2"></div>

        {/* Perfil Mini (Opcional si ya está en el sidebar, pero útil para Quick Settings) */}
        <div className="flex items-center gap-3 pl-2 cursor-pointer group">
          <div className="text-right hidden md:block">
            <p className="text-xs font-bold text-titanium-dark group-hover:text-electric transition-colors">Admin User</p>
            <p className="text-[10px] text-slate-400">Sucursal Central</p>
          </div>
          <div className="h-9 w-9 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-titanium font-bold shadow-sm group-hover:shadow-md transition-all">
            AU
          </div>
        </div>

      </div>
    </header>
  );
};