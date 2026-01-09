import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/shared/Sidebar';
import { Navbar } from '../components/shared/Navbar';
import { motion } from 'framer-motion';

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-surface font-sans text-titanium flex overflow-hidden">
      
      {/* 1. Sidebar (Fijo a la izquierda) */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* 2. Contenedor Principal (Animado) */}
      <motion.div 
        layout
        className="flex-1 flex flex-col min-h-screen relative overflow-y-auto overflow-x-hidden"
        /* Calculamos el margen izquierdo basado en el estado del sidebar.
           Sidebar abierto: 256px, Cerrado: 80px.
           Usamos marginLeft en lugar de paddingLeft para que el Navbar ocupe todo el ancho disponible.
        */
        animate={{ marginLeft: isSidebarOpen ? "256px" : "80px" }}
        transition={{ type: "spring", stiffness: 100, damping: 10 }}
      >
        {/* Navbar (Sticky top inside content) */}
        <Navbar 
          isSidebarOpen={isSidebarOpen} 
          onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} // Para móvil
        />

        {/* Contenido de la Página */}
        <main className="p-7 w-full max-w-[1600px] mx-auto">
          <Outlet /> 
        </main>

      </motion.div>
    </div>
  );
};

export default AdminLayout;