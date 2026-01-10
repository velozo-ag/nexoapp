import React, { useState } from 'react';
import { FinanceStats } from './components/FinanceStats';
import { MovementsTable } from './components/MovementsTable';
import { NewTransactionModal } from './components/NewTransactionModal';
import { Plus, Download } from 'lucide-react';
import { Button } from '../../components/ui/Button';

// MOCK DATA CALCULADA (Como si viniera del Backend ordenada)
// El balance se calcula acumulativamente desde el saldo inicial
const MOVEMENTS_DATA = [
  { id: 1, type: 'income', category: 'Aporte', concept: 'Saldo Inicial de Caja', account: 'Caja Chica', user: 'Admin', date: '08/10', time: '08:00', amount: 10000, balance: 10000 },
  { id: 2, type: 'income', category: 'Ventas', concept: 'Ventas Turno Mañana', account: 'Caja Chica', user: 'Sistema', date: '08/10', time: '13:00', amount: 45200, balance: 55200 },
  { id: 3, type: 'expense', category: 'Proveedores', concept: 'Pago Coca-Cola', account: 'Caja Chica', user: 'Admin', date: '08/10', time: '14:30', amount: 12500, balance: 42700 },
  { id: 4, type: 'expense', category: 'Servicios', concept: 'Pago Internet', account: 'Banco', user: 'Admin', date: '07/10', time: '09:00', amount: 8900, balance: 33800 },
  { id: 5, type: 'income', category: 'Venta Manual', concept: 'Venta Especial Sin Ticket', account: 'Caja Chica', user: 'Admin', date: '07/10', time: '18:00', amount: 2000, balance: 35800 },
];

export const FinancePage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-titanium-dark">Finanzas</h1>
          <p className="text-sm text-slate-500">Libro diario y control de cajas.</p>
        </div>
        <div className="flex gap-2">
            <Button variant="outline" className="gap-2 border-slate-200 text-slate-600">
                <Download size={16}/> Reporte
            </Button>
            <Button onClick={() => setIsModalOpen(true)} className="gap-2 bg-electric hover:bg-electric-light shadow-lg shadow-blue-200">
                <Plus size={18}/> Nuevo Movimiento
            </Button>
        </div>
      </div>

      <FinanceStats />

      {/* Tabla */}
      <div>
         <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg text-titanium-dark">Libro Diario</h3>
            <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded">Últimos 30 días</span>
         </div>
         <MovementsTable movements={MOVEMENTS_DATA} />
      </div>

      <NewTransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

    </div>
  );
};

export default FinancePage;