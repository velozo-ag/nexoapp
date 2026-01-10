import React from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  FileText,
  History,
  LogOut,
  ChevronRight,
  ChevronLeft,
  Settings, 
} from "lucide-react";
import { cn } from "../../lib/utils";
import isologotipo from "../../assets/isologotipo.png";

const MENU_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: ShoppingCart, label: "Punto de Venta", path: "/pos" },
  { icon: History, label: "Historial Ventas", path: "/sales-history" },
  { icon: Package, label: "Inventario", path: "/inventory" },
  { icon: FileText, label: "Finanzas", path: "/finance" },
  { icon: Users, label: "Clientes", path: "/customers" },
];

export const Sidebar = ({ isOpen, setIsOpen }) => {
  return (
    <motion.aside
      initial={false}
      animate={{ width: isOpen ? 220 : 80 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className="h-screen bg-titanium-dark text-white flex flex-col fixed left-0 top-0 z-50 border-r border-titanium-light/20 shadow-2xl"
    >
      {/* 1. Header con Logo */}
      <div className="h-20 flex items-center px-6 border-b border-titanium-light/10 relative overflow-hidden">
        <div className="flex items-center gap-3 whitespace-nowrap">
          <img
            src={isologotipo}
            alt="Nexo Logo"
            className="w-8 h-8 object-contain min-w-[32px]"
          />
          <AnimatePresence>
            {isOpen && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="text-2xl mb-1 font-black tracking-tighter text-white font-sans lowercase"
              >
                nexo<span className="text-electric-light">.</span>
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* BOTÓN FLOTANTE */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="absolute -right-3 top-16 bg-electric text-white p-1.5 rounded-full shadow-glow-blue hover:bg-electric-light transition-all z-[60] border-1 border-surface hover:scale-110 active:scale-95"
      >
        {isOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
      </button>

      {/* 2. Navigation Links (Principal) */}
      <nav className="flex-1 py-8 px-3 space-y-3 overflow-y-auto overflow-x-hidden custom-scrollbar">
        {isOpen ? (
          <p className="px-3 text-[10px] uppercase tracking-wider text-slate-500 font-bold mb-2 animate-in fade-in slide-in-from-left-2">
            Principal
          </p>
        ) : (
          <div className="flex justify-center px-3 mb-2">
             <div className="h-0.5 w-4 bg-slate-0 rounded-full"></div>
          </div>
        )}

        {MENU_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "relative block transition-all group outline-none",
                !isOpen && "flex justify-center"
              )
            }
          >
            {({ isActive }) => (
              <motion.div
                whileHover={{ scale: 1.05, x: isOpen ? 5 : 0 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  "flex items-center rounded-xl transition-colors relative overflow-hidden",
                  isOpen
                    ? "px-3 py-3 gap-3 w-full"
                    : "w-12 h-12 justify-center",
                  isActive
                    ? "bg-electric text-white shadow-glow-blue"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                )}
              >
                <item.icon size={20} className="min-w-[20px]" />

                <AnimatePresence>
                  {isOpen && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: "auto" }}
                      exit={{ opacity: 0, width: 0 }}
                      className="text-sm font-medium whitespace-nowrap overflow-hidden"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </NavLink>
        ))}
      </nav>

      {/* 3. Footer (Settings + User) */}
      <div className="p-4 border-t border-titanium-light/10 space-y-2">
        
        {/* LINK CONFIGURACIÓN (Agregado Aquí) */}
        <NavLink
            to="/settings"
            className={({ isActive }) =>
              cn(
                "flex items-center rounded-xl transition-colors relative overflow-hidden group",
                !isOpen && "justify-center w-12 h-12 mx-auto",
                isOpen && "px-3 py-3 gap-3 w-full",
                isActive
                    ? "bg-white/10 text-white" 
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
              )
            }
        >
            <Settings size={20} className="min-w-[20px]" />
            <AnimatePresence>
                {isOpen && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: "auto" }}
                      exit={{ opacity: 0, width: 0 }}
                      className="text-sm font-medium whitespace-nowrap overflow-hidden"
                    >
                      Configuración
                    </motion.span>
                )}
            </AnimatePresence>
        </NavLink>

        {/* PERFIL USUARIO / LOGOUT */}
        <div
          className={cn(
            "flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 cursor-pointer transition-colors border border-transparent hover:border-white/5",
            !isOpen && "justify-center"
          )}
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-electric to-purple-500 flex items-center justify-center text-xs font-bold text-white shadow-lg shrink-0">
            AD
          </div>
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 overflow-hidden"
              >
                <p className="text-sm font-bold truncate text-white">Admin</p>
                <p className="text-[10px] text-slate-400 truncate">Cerrar Sesión</p>
              </motion.div>
            )}
          </AnimatePresence>
          {isOpen && (
            <LogOut
              size={16}
              className="text-slate-500 hover:text-red-400 transition-colors"
            />
          )}
        </div>
      </div>
    </motion.aside>
  );
};