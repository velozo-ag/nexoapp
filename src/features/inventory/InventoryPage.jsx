import React, { useState } from 'react';
import { InventoryStats } from './components/InventoryStats';
import { InventoryTable } from './components/InventoryTable';
import { HistoryModal } from './components/HistoryModal';
import { QuickAdjustModal } from './components/QuickAdjustModal';
import { PrintLabelsModal } from './components/PrintLabelsModal';
import { BulkActionsFloatingBar } from './components/BulkActionsFloatingBar';
import { Search, Filter, Plus, Download } from 'lucide-react';
import { Button } from '../../components/ui/Button';

// Mock Data con proveedor
const PRODUCTS_DATA = [
  { id: 1, name: 'Coca Cola 2.5L', sku: 'BEB-001', price: 1200, stock: 45, provider: 'Coca-Cola Dist.' },
  { id: 2, name: 'Papas Lays Clásicas', sku: 'SNK-023', price: 850, stock: 8, provider: 'Pepsico Arg' },
  { id: 3, name: 'Fernet Branca 750ml', sku: 'ALC-104', price: 4500, stock: 120, provider: 'Branca Oficial' },
];

export const InventoryPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  
  // Estados de Modales
  const [historyModalOpen, setHistoryModalOpen] = useState(false);
  const [adjustModalOpen, setAdjustModalOpen] = useState(false);
  const [labelsModalOpen, setLabelsModalOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(null);

  // Lógica de Selección
  const handleToggleSelect = (id) => {
    if (id === 'all') {
      setSelectedIds(selectedIds.length === PRODUCTS_DATA.length ? [] : PRODUCTS_DATA.map(p => p.id));
    } else {
      setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    }
  };

  // Handlers de Modales
  const openHistory = (product) => { setActiveProduct(product); setHistoryModalOpen(true); };
  const openAdjust = (product) => { setActiveProduct(product); setAdjustModalOpen(true); };

  return (
    <div className="space-y-6 relative min-h-screen pb-10">
      
      {/* Header */}
      <div className="flex justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-titanium-dark">Inventario</h1>
          <p className="text-sm text-slate-500">Gestión total de catálogo.</p>
        </div>
        <div className="flex gap-2">
           <Button variant="outline" className="gap-2 text-slate-600 border-slate-200">
             <Download size={16} /> Exportar
           </Button>
           <Button className="gap-2 shadow-glow-blue">
             <Plus size={18} /> Nuevo
           </Button>
        </div>
      </div>

      <InventoryStats />

      {/* Toolbar */}
      <div className="flex gap-3">
         <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar..." 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-electric/20 text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
         </div>
         <button className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-500 font-bold text-sm hover:border-electric hover:text-electric flex gap-2 items-center transition-colors">
            <Filter size={18} /> Filtros
         </button>
      </div>

      {/* Tabla */}
      <InventoryTable 
        products={PRODUCTS_DATA} 
        selectedIds={selectedIds}
        onToggleSelect={handleToggleSelect}
        onOpenHistory={openHistory}
        onOpenAdjust={openAdjust}
      />

      {/* Barra Flotante de Acciones Masivas */}
      <BulkActionsFloatingBar 
        selectedCount={selectedIds.length} 
        onClear={() => setSelectedIds([])}
        onPrintLabels={() => setLabelsModalOpen(true)}
      />

      {/* MODALES */}
      <HistoryModal 
        isOpen={historyModalOpen} 
        onClose={() => setHistoryModalOpen(false)} 
        product={activeProduct} 
      />
      <QuickAdjustModal 
        isOpen={adjustModalOpen} 
        onClose={() => setAdjustModalOpen(false)} 
        product={activeProduct} 
      />
      <PrintLabelsModal 
        isOpen={labelsModalOpen} 
        onClose={() => setLabelsModalOpen(false)} 
        selectedCount={selectedIds.length} 
      />

    </div>
  );
};

export default InventoryPage;