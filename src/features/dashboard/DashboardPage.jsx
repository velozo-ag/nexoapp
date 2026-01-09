import React from 'react';
import { DashboardHeader } from './components/DashboardHeader';
import { KpiGrid } from './components/KpiGrid';
import { CashFlowChart } from './components/CashFlowChart';
import { RecentActivity } from './components/RecentActivity';
import { ExpensePieWidget, FinancialGoalsWidget, StockListWidget } from './components/QuickStats';

export const DashboardPage = () => {
  return (
    <div className="space-y-3 pb-4 h-[calc(85vh-20px)] overflow-hidden flex flex-col">
      
      {/* Header Compacto */}
      <div className="shrink-0">
         <DashboardHeader />
      </div>

      {/* --- FILA SUPERIOR (KPIs + Stock List) --- */}
      <div className="grid grid-cols-12 gap-3 shrink-0 h-24">
         {/* Los 3 KPIs Financieros ocupan el ancho de las 2 primeras columnas inferiores (9/12 columnas visuales aprox, ajustado a 9) */}
         <div className="col-span-12 lg:col-span-9">
            <KpiGrid />
         </div>
         {/* El Widget de Stock ocupa el lugar del 4to KPI (Derecha) */}
         <div className="col-span-12 lg:col-span-3">
            <StockListWidget />
         </div>
      </div>

      {/* --- FILA PRINCIPAL (Charts + Agenda) --- */}
      <div className="grid grid-cols-12 gap-3 flex-1 min-h-0 max-h-90">
        
        {/* COLUMNA 1: Flujo de Caja (ROJO EN DIAGRAMA - 50%) */}
        <div className="col-span-12 lg:col-span-6 h-full min-h-0">
          <CashFlowChart />
        </div>

        {/* COLUMNA 2: Torta + Objetivos (VERDE EN DIAGRAMA - 25%) */}
        <div className="col-span-12 lg:col-span-3 flex flex-col gap-3 h-full min-h-0">
           <div className="h-1/2 min-h-0">
              <ExpensePieWidget />
           </div>
           <div className="h-1/2 min-h-0">
              <FinancialGoalsWidget />
           </div>
        </div>

        {/* COLUMNA 3: Agenda (AMARILLO EN DIAGRAMA - 25%) */}
        <div className="col-span-12 lg:col-span-3 h-full min-h-0">
          <RecentActivity />
        </div>

      </div>
      
    </div>
  );
};

export default DashboardPage;