import React from 'react';
import { Users, Shield, Plus, Trash2, Edit2 } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';

// Mock Users
const USERS = [
  { id: 1, name: 'Juan Pérez', role: 'Admin', email: 'juan@nexo.com', status: 'active' },
  { id: 2, name: 'Caja Mañana', role: 'Vendedor', email: 'caja1@nexo.com', status: 'active' },
  { id: 3, name: 'Caja Tarde', role: 'Vendedor', email: 'caja2@nexo.com', status: 'inactive' },
];

export const TeamSettings = () => {
  return (
    <div className="max-w-4xl space-y-6">
      
      <div className="flex justify-between items-center">
         <div>
            <h3 className="text-lg font-black text-titanium-dark">Equipo de Trabajo</h3>
            <p className="text-sm text-slate-500">Gestiona accesos y permisos del sistema.</p>
         </div>
         <Button className="gap-2 shadow-glow-blue">
            <Plus size={18} /> Nuevo Usuario
         </Button>
      </div>

      <Card className="overflow-hidden p-0">
         <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
               <tr>
                  <th className="p-4">Usuario</th>
                  <th className="p-4">Rol</th>
                  <th className="p-4 text-center">Estado</th>
                  <th className="p-4 text-right">Acciones</th>
               </tr>
            </thead>
            <tbody className="text-sm divide-y divide-slate-100">
               {USERS.map(user => (
                  <tr key={user.id} className="group hover:bg-slate-50/50 transition-colors">
                     <td className="p-4">
                        <div className="flex items-center gap-3">
                           <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500">
                              {user.name.substring(0,2).toUpperCase()}
                           </div>
                           <div>
                              <p className="font-bold text-titanium-dark">{user.name}</p>
                              <p className="text-xs text-slate-400">{user.email}</p>
                           </div>
                        </div>
                     </td>
                     <td className="p-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${
                           user.role === 'Admin' 
                           ? 'bg-purple-50 text-purple-700 border-purple-100' 
                           : 'bg-blue-50 text-blue-700 border-blue-100'
                        }`}>
                           {user.role === 'Admin' ? <Shield size={12}/> : <Users size={12}/>}
                           {user.role}
                        </span>
                     </td>
                     <td className="p-4 text-center">
                        <div className="flex justify-center">
                            <div className={`w-2 h-2 rounded-full ${user.status === 'active' ? 'bg-emerald-500' : 'bg-slate-300'}`}></div>
                        </div>
                     </td>
                     <td className="p-4 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                           <button className="p-2 text-slate-400 hover:text-electric hover:bg-electric/10 rounded-lg"><Edit2 size={16}/></button>
                           <button className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg"><Trash2 size={16}/></button>
                        </div>
                     </td>
                  </tr>
               ))}
            </tbody>
         </table>
      </Card>
      
      {/* Explicación de Roles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
         <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
            <h4 className="font-bold text-purple-800 text-sm mb-1 flex items-center gap-2"><Shield size={14}/> Permisos de Admin</h4>
            <p className="text-xs text-purple-600/80">Acceso total: Finanzas, Costos, Edición de Stock y Configuración.</p>
         </div>
         <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
            <h4 className="font-bold text-blue-800 text-sm mb-1 flex items-center gap-2"><Users size={14}/> Permisos de Vendedor</h4>
            <p className="text-xs text-blue-600/80">Acceso limitado: Solo POS (Ventas), Consulta de Stock y Cierre de Turno propio.</p>
         </div>
      </div>

    </div>
  );
};