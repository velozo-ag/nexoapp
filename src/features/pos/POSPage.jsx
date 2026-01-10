import React, { useState } from 'react';
import { Search, Filter, LayoutGrid, List, Plus, LogOut } from 'lucide-react'; // <--- Agregado LogOut
import { ProductCard } from './components/ProductCard';
import { CartSection } from './components/CartSection';
import { ShiftClosureModal } from './components/ShiftClosureModal'; // <--- Agregado Import Modal
import { useCartStore } from '../../stores/useCartStore';
import { Button } from '../../components/ui/Button';

// Datos Mock (Mismos de antes)
const MOCK_PRODUCTS = [
  { id: 1, name: 'Coca Cola 2.5L', price: 1200, stock: 50, sku: 'COCA-001', category: 'Bebidas' },
  { id: 2, name: 'Papas Lays Clásicas', price: 850, stock: 24, sku: 'LAYS-002', category: 'Snacks' },
  { id: 3, name: 'Agua Mineral 500ml', price: 500, stock: 100, sku: 'AGUA-003', category: 'Bebidas' },
  { id: 4, name: 'Galletas Oreo', price: 600, stock: 15, sku: 'OREO-004', category: 'Galletas' },
  { id: 5, name: 'Cerveza Quilmes', price: 900, stock: 60, sku: 'QUIL-005', category: 'Alcohol' },
  { id: 6, name: 'Chicle Beldent', price: 150, stock: 200, sku: 'BELD-006', category: 'Kiosco' },
  { id: 7, name: 'Fernet Branca', price: 4500, stock: 10, sku: 'FERN-007', category: 'Alcohol' },
  { id: 8, name: 'Pan Lactal', price: 1100, stock: 8, sku: 'PAN-008', category: 'Almacén' },
];

const CATEGORIES = ['Todos', 'Bebidas', 'Snacks', 'Alcohol', 'Kiosco', 'Almacén'];

export const POSPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [viewMode, setViewMode] = useState('grid');
  const addItem = useCartStore((state) => state.addItem);
  
  // ESTADO PARA EL MODAL DE CIERRE
  const [isShiftModalOpen, setIsShiftModalOpen] = useState(false); // <--- Nuevo Estado

  // Filtrado
  const filteredProducts = MOCK_PRODUCTS.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'Todos' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

 return (
  <div className="grid lg:grid-cols-3 gap-4 h-[calc(99vh-185px)] w-full">  
      {/* --- COLUMNA IZQUIERDA: PRODUCTOS --- */}
      <div className="lg:col-span-2 flex flex-col h-full min-h-0">
        
        {/* 1. Header (Fijo) */}
        <div className="mb-4 space-y-3 shrink-0">
           {/* Buscador, Botones y Toggle */}
           <div className="flex gap-3">
             <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  type="text"
                  placeholder="Buscar por nombre o código (SKU)..."
                  className="w-full pl-12 pr-4 py-3 bg-white rounded-xl border border-slate-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-electric/20 text-lg font-medium"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  autoFocus
                />
             </div>

             {/* BOTÓN CERRAR TURNO (Agregado Aquí) */}
             <button 
                onClick={() => setIsShiftModalOpen(true)}
                className="px-4 bg-rose-50 border border-rose-100 text-rose-300 hover:bg-rose-100 hover:text-rose-700 font-bold rounded-xl transition-colors flex items-center gap-2 whitespace-nowrap shadow-sm"
                title="Cerrar Turno"
                disabled
             >
                <LogOut size={20} />
                <span className="hidden xl:inline">Cerrar Turno</span>
             </button>

             <div className="bg-white p-1 rounded-xl border border-slate-200 flex items-center shadow-sm shrink-0">
               <button 
                 onClick={() => setViewMode('grid')}
                 className={`p-2.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-electric text-white shadow-md' : 'text-slate-400 hover:bg-slate-50'}`}
               >
                 <LayoutGrid size={20} />
               </button>
               <button 
                 onClick={() => setViewMode('table')}
                 className={`p-2.5 rounded-lg transition-all ${viewMode === 'table' ? 'bg-electric text-white shadow-md' : 'text-slate-400 hover:bg-slate-50'}`}
               >
                 <List size={20} />
               </button>
             </div>
           </div>

           {/* Categorías */}
           <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar shrink-0">
              {CATEGORIES.map(cat => (
                 <button
                   key={cat}
                   onClick={() => setActiveCategory(cat)}
                   className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-colors border ${
                     activeCategory === cat 
                       ? 'bg-titanium-dark text-white border-titanium-dark' 
                       : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                   }`}
                 >
                   {cat}
                 </button>
              ))}
           </div>
        </div>

        {/* 2. Área de Contenido SCROLLEABLE */}
        <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar bg-slate-50/50 rounded-2xl border border-slate-200/60 p-2">
           
           {filteredProducts.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400">
                 <Filter size={48} className="mb-4 opacity-50"/>
                 <p>No se encontraron productos.</p>
              </div>
           ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
                 {filteredProducts.map((product) => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onAdd={addItem} 
                    />
                 ))}
              </div>
           ) : (
              <div className="min-w-full inline-block align-middle">
                 <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-100 sticky top-0 z-10 shadow-sm">
                       <tr>
                          <th className="px-4 py-3 text-left text-xs font-bold text-slate-500 uppercase">Producto</th>
                          <th className="px-4 py-3 text-left text-xs font-bold text-slate-500 uppercase">SKU</th>
                          <th className="px-4 py-3 text-left text-xs font-bold text-slate-500 uppercase">Stock</th>
                          <th className="px-4 py-3 text-right text-xs font-bold text-slate-500 uppercase">Precio</th>
                          <th className="px-4 py-3 text-right text-xs font-bold text-slate-500 uppercase"></th>
                       </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                       {filteredProducts.map((product) => (
                          <tr 
                            key={product.id} 
                            onClick={() => addItem(product)}
                            className="hover:bg-indigo-50/50 cursor-pointer transition-colors even:bg-slate-50/50"
                          >
                             <td className="px-4 py-3">
                                <div className="text-sm font-bold text-titanium-dark">{product.name}</div>
                                <div className="text-xs text-slate-400">{product.category}</div>
                             </td>
                             <td className="px-4 py-3 text-xs text-slate-500 font-mono">{product.sku}</td>
                             <td className="px-4 py-3">
                                <span className={`px-2 py-0.5 inline-flex text-[10px] font-bold rounded-full ${
                                   product.stock < 10 ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'
                                }`}>
                                   {product.stock}
                                </span>
                             </td>
                             <td className="px-4 py-3 text-right text-sm font-black text-electric">${product.price}</td>
                             <td className="px-4 py-3 text-right">
                                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 rounded-full hover:bg-electric hover:text-white">
                                   <Plus size={16} />
                                </Button>
                             </td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           )}
        </div>
      </div>

      {/* --- COLUMNA DERECHA: TICKET --- */}
      <div className="h-full min-h-0">
         <CartSection />
      </div>

      {/* MODAL DE CIERRE (Agregado al final) */}
      <ShiftClosureModal 
        isOpen={isShiftModalOpen} 
        onClose={() => setIsShiftModalOpen(false)} 
      />

    </div>
  );
};

export default POSPage;