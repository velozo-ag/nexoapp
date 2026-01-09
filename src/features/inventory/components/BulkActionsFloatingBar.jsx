import React from 'react';
import { Trash2, Printer, Tag, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const BulkActionsFloatingBar = ({ selectedCount, onClear, onPrintLabels }) => {
  return (
    <AnimatePresence>
      {selectedCount > 0 && (
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-titanium-dark text-white rounded-2xl shadow-2xl shadow-titanium/40 px-6 py-3 flex items-center gap-6 border border-slate-700"
        >
          <div className="flex items-center gap-3 border-r border-slate-600 pr-6">
            <span className="bg-electric text-white font-black text-xs px-2 py-1 rounded-md">{selectedCount}</span>
            <span className="text-sm font-medium text-slate-300">Seleccionados</span>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={onPrintLabels}
              className="flex items-center gap-2 px-3 py-1.5 hover:bg-white/10 rounded-lg transition-colors text-sm font-bold text-slate-200 hover:text-white"
            >
              <Printer size={16} /> Etiquetas
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-white/10 rounded-lg transition-colors text-sm font-bold text-slate-200 hover:text-white">
              <Tag size={16} /> Categoría
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-rose-500/20 text-rose-400 hover:text-rose-300 rounded-lg transition-colors text-sm font-bold">
              <Trash2 size={16} /> Eliminar
            </button>
          </div>

          <button onClick={onClear} className="ml-2 p-1 hover:bg-white/10 rounded-full text-slate-400 hover:text-white transition-colors">
            <X size={18} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};