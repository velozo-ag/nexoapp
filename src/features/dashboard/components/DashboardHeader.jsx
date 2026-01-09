import React from "react";
import {
  ShoppingCart,
  Plus,
  PackagePlus,
  UserPlus,
  Wallet,
  Clock,
} from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { Card } from "../../../components/ui/Card";

export const DashboardHeader = () => {
  return (
    <div className="space-y-6">
      {/* 1. Título y Estado de Caja */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-black text-titanium-dark tracking-tight mb-1">
            Dashboard
          </h1>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>Resumen general</span>
            <span className="w-1 h-1 rounded-full bg-slate-300"></span>
            <span className="flex items-center gap-1 text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Caja Abierta
            </span>
            <span className="flex items-center gap-1 text-slate-400 text-xs">
              <Clock size={12} /> 08:30 AM
            </span>
          </div>
        </div>

        {/* Botón Principal (POS) */}
        <Button
          size="lg"
          className="shadow-glow-blue w-full md:w-auto gap-2 text-base"
        >
          <ShoppingCart size={20} strokeWidth={2.5} />
          Ir al Punto de Venta
        </Button>
      </div>

      {/* 2. Barra de Accesos Rápidos (Quick Actions) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <QuickActionBtn
          icon={PackagePlus}
          label="Nuevo Producto"
          color="hover:border-blue-200 hover:bg-blue-50 text-blue-600"
        />
        <QuickActionBtn
          icon={UserPlus}
          label="Nuevo Cliente"
          color="hover:border-purple-200 hover:bg-purple-50 text-purple-600"
        />
        <QuickActionBtn
          icon={Wallet}
          label="Registrar Gasto"
          color="hover:border-red-200 hover:bg-red-50 text-red-600"
        />
        <QuickActionBtn
          icon={Plus}
          label="Otro Movimiento"
          color="hover:border-slate-300 hover:bg-slate-50 text-slate-600"
        />
      </div>
    </div>
  );
};

// Sub-componente local para los botones de acción
const QuickActionBtn = ({ icon: Icon, label, color }) => (
  <button
    className={`flex items-center justify-center gap-2 p-3 rounded-xl border border-slate-200 bg-white transition-all active:scale-95 shadow-sm ${color}`}
  >
    <Icon size={18} />
    <span className="text-sm font-bold text-titanium">{label}</span>
  </button>
);
