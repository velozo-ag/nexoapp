import React, { useState } from 'react';
import { CustomerStats } from './components/CustomerStats';
import { CustomerTable } from './components/CustomerTable';
import { CustomerDetailModal } from './components/CustomerDetailModal';
import { Search, UserPlus, Download, Filter } from 'lucide-react';
import { Button } from '../../components/ui/Button';

// Mock Data
const CUSTOMERS_DATA = [
  { id: 1, name: 'Juan Pérez', phone: '+54 9 11 1234-5678', email: 'juan@mail.com', dni: '30.123.456', debt: 12500, status: 'active' },
  { id: 2, name: 'María Gomez', phone: '+54 9 11 8765-4321', email: 'maria@mail.com', dni: '28.987.654', debt: 0, status: 'active' },
  { id: 3, name: 'Taller Mecánico El Tuerca', phone: '4444-5555', email: 'taller@mail.com', dni: '20.111.222', debt: 45000, status: 'active' },
  { id: 4, name: 'Carlos Inactivo', phone: '-', email: '-', dni: '-', debt: 8900, status: 'inactive' },
];

export const CustomersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSelectCustomer = (customer) => {
    setSelectedCustomer(customer);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-titanium-dark">Clientes</h1>
          <p className="text-sm text-slate-500">Gestión de contactos y cuentas corrientes.</p>
        </div>
        <div className="flex gap-2">
            <Button variant="outline" className="gap-2 border-slate-200 text-slate-600">
                <Download size={16}/> Exportar Lista
            </Button>
            <Button className="gap-2 shadow-glow-blue">
                <UserPlus size={18}/> Nuevo Cliente
            </Button>
        </div>
      </div>

      <CustomerStats />

      {/* Toolbar */}
      <div className="flex gap-3">
         <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar por nombre, DNI o teléfono..." 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-electric/20 text-sm font-medium"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
         </div>
         <button className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-500 font-bold text-sm hover:border-electric hover:text-electric flex gap-2 items-center transition-colors">
            <Filter size={18} /> Solo Deudores
         </button>
      </div>

      {/* Tabla */}
      <CustomerTable customers={CUSTOMERS_DATA} onSelect={handleSelectCustomer} />

      {/* Modal Detalle */}
      <CustomerDetailModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        customer={selectedCustomer} 
      />

    </div>
  );
};

export default CustomersPage;