import React, { useState } from 'react';
import { SalesStats } from './components/SalesStats';
import { SalesTable } from './components/SalesTable';
import { TicketDetailModal } from './components/TicketDetailModal';
import { Search, Filter, CalendarRange, Download } from 'lucide-react';
import { Button } from '../../components/ui/Button';

// Mock Data de Ventas
const MOCK_SALES = [
  { 
    id: '1024', date: '08/10/2026', time: '10:30', client: 'Consumidor Final', 
    method: 'Efectivo', total: 12500, status: 'completed', cashier: 'Admin User',
    items: [
        { qty: 2, name: 'Coca Cola 2.5L', total: 5000 },
        { qty: 1, name: 'Fernet Branca', total: 7500 }
    ]
  },
  { 
    id: '1023', date: '08/10/2026', time: '10:15', client: 'Juan Pérez', 
    method: 'Tarjeta', total: 4500, status: 'completed', cashier: 'Caja 1',
    items: [
        { qty: 1, name: 'Papas Lays', total: 4500 }
    ]
  },
  { 
    id: '1022', date: '08/10/2026', time: '09:45', client: 'Maria Gomez', 
    method: 'Cuenta Corriente', total: 8900, status: 'pending', cashier: 'Admin User',
    items: [
        { qty: 2, name: 'Vino Malbec', total: 8900 }
    ]
  },
  { 
    id: '1021', date: '07/10/2026', time: '19:30', client: 'Consumidor Final', 
    method: 'QR', total: 3200, status: 'canceled', cashier: 'Caja 1',
    items: [
        { qty: 1, name: 'Cerveza Pack x6', total: 3200 }
    ]
  },
];

export const SalesHistoryPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSale, setSelectedSale] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetail = (sale) => {
      setSelectedSale(sale);
      setIsModalOpen(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-titanium-dark">Historial de Ventas</h1>
          <p className="text-sm text-slate-500">Auditoría de transacciones y tickets.</p>
        </div>
        <Button variant="outline" className="gap-2 text-slate-600 border-slate-200 hover:bg-slate-50">
           <Download size={16} /> Exportar Reporte
        </Button>
      </div>

      {/* KPI Stats */}
      <SalesStats />

      {/* Toolbar (Filtros) */}
      <div className="flex flex-col sm:flex-row gap-3">
         {/* Buscador */}
         <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar por ID, cliente o monto..." 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-electric/20 text-sm font-medium"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
         </div>
         
         {/* Filtros Dropdown */}
         <div className="flex gap-2 overflow-x-auto pb-1">
            <button className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-500 font-bold text-xs hover:border-electric hover:text-electric flex gap-2 items-center transition-colors whitespace-nowrap">
               <CalendarRange size={16} /> Últimos 7 días
            </button>
            <select className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 focus:outline-none focus:border-electric cursor-pointer">
               <option>Todos los Métodos</option>
               <option>Efectivo</option>
               <option>Tarjeta</option>
               <option>Cuenta Corriente</option>
            </select>
            <select className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 focus:outline-none focus:border-electric cursor-pointer">
               <option>Todos los Estados</option>
               <option>Completado</option>
               <option>Pendiente</option>
               <option>Anulado</option>
            </select>
         </div>
      </div>

      {/* Tabla Principal */}
      <SalesTable sales={MOCK_SALES} onViewDetail={handleViewDetail} />

      {/* Modal de Detalle */}
      <TicketDetailModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        sale={selectedSale}
      />

    </div>
  );
};

export default SalesHistoryPage;