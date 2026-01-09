import React from 'react';
import { Card } from '../../../components/ui/Card';
import { Calendar as CalendarIcon, Clock, MapPin } from 'lucide-react';

const events = [
  { id: 1, day: '15', title: 'Venc. IVA', type: 'tax', color: 'bg-rose-500' },
  { id: 2, day: '18', title: 'Pago Prov.', type: 'payment', color: 'bg-amber-500' },
  { id: 3, day: '24', title: 'Reunión Socio', type: 'meeting', color: 'bg-blue-500' },
];

export const RecentActivity = () => {
  return (
    <Card className="h-full flex flex-col p-4 bg-yellow-50/30 border-yellow-100">
      {/* HEADER AGENDA */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-sm text-titanium-dark flex items-center gap-2">
           <CalendarIcon size={16} className="text-slate-400"/> Agenda
        </h3>
        <span className="text-[10px] font-bold text-slate-500">Octubre 2026</span>
      </div>
      
      {/* 1. VISUALIZACIÓN DE 3 SEMANAS (21 Días) */}
      <div className="grid grid-cols-7 gap-1 mb-6">
        {['L','M','M','J','V','S','D'].map(d => (
            <span key={d} className="text-center text-[9px] font-bold text-slate-300 mb-1">{d}</span>
        ))}
        
        {/* Generamos 21 días simulados */}
        {[...Array(21)].map((_, i) => {
            const day = i + 10; // Empezamos día 10 para demo
            const hasEvent = events.find(e => e.day === day.toString());
            const isToday = i === 4; // Simulamos hoy

            return (
                <div key={i} className={`
                    aspect-square flex flex-col items-center justify-center rounded-lg text-[10px] relative border transition-colors
                    ${isToday ? 'bg-white border-electric text-electric font-black shadow-sm' : 'border-transparent text-slate-500 hover:bg-white hover:border-slate-200'}
                `}>
                    <span>{day}</span>
                    {hasEvent && (
                        <span className={`w-1.5 h-1.5 rounded-full mt-0.5 ${hasEvent.color}`}></span>
                    )}
                </div>
            )
        })}
      </div>

      <div className="h-px bg-slate-200 w-full mb-4"></div>

      {/* 2. DESCRIPCIÓN DE FECHAS (LISTA ABAJO) */}
      <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Próximos Eventos</p>
        {events.map((event) => (
          <div key={event.id} className="flex gap-3 items-start group cursor-pointer hover:bg-white p-2 rounded-xl transition-all border border-transparent hover:border-slate-100 hover:shadow-sm">
             <div className={`w-1 h-full min-h-[30px] rounded-full ${event.color}`}></div>
             <div className="min-w-0 flex-1">
               <div className="flex justify-between items-start">
                  <p className="text-xs font-bold text-titanium-dark truncate">{event.title}</p>
                  <span className="text-[10px] font-black text-slate-500">{event.day} Oct</span>
               </div>
               <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-400">
                  <span className="flex items-center gap-1"><Clock size={10} /> 10:00</span>
                  {event.type === 'meeting' && <span className="flex items-center gap-1"><MapPin size={10} /> Office</span>}
               </div>
             </div>
          </div>
        ))}
      </div>
    </Card>
  );
};