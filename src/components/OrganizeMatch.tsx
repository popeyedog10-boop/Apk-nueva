import { useState } from 'react';
import { motion } from 'motion/react';
import { X, MapPin, Calendar as CalendarIcon, Clock, Users, DollarSign, Zap } from 'lucide-react';
import { Match } from '../types';

export default function OrganizeMatch({ onClose, onCreate }: { onClose: () => void, onCreate: (data: Omit<Match, 'id'>) => void }) {
  const [formData, setFormData] = useState({
    cancha: '',
    fecha: '',
    hora: '',
    precio: 1200,
    jugadoresNecesarios: 12,
    intensidad: 8
  });

  const handleSubmit = (e: any) => {
    e.preventDefault();
    onCreate(formData);
    onClose();
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex flex-col"
    >
      <header className="p-6 flex justify-between items-center">
        <h2 className="text-2xl font-black italic uppercase tracking-tighter">
          Organizar <span className="text-neon-text">Partido</span>
        </h2>
        <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
          <X size={20} />
        </button>
      </header>

      <div className="flex-grow overflow-y-auto px-6 pb-12">
        <form onSubmit={handleSubmit} className="space-y-6 max-w-md mx-auto">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest opacity-40 flex items-center gap-2">
              <MapPin size={12} /> Nombre de la Cancha
            </label>
            <input 
              required
              className="input-bento w-full"
              placeholder="Ej. Stadium 5 o Camp Nou"
              value={formData.cancha}
              onChange={e => setFormData({ ...formData, cancha: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest opacity-40 flex items-center gap-2">
                <CalendarIcon size={12} /> Fecha
              </label>
              <input 
                required
                type="date"
                className="input-bento w-full"
                value={formData.fecha}
                onChange={e => setFormData({ ...formData, fecha: e.target.value })}
                onFocus={(e) => (e.target as any).showPicker?.()}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest opacity-40 flex items-center gap-2">
                <Clock size={12} /> Hora
              </label>
              <input 
                required
                type="time"
                className="input-bento w-full"
                value={formData.hora}
                onChange={e => setFormData({ ...formData, hora: e.target.value })}
                onFocus={(e) => (e.target as any).showPicker?.()}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest opacity-40 flex items-center gap-2">
                <DollarSign size={12} /> Precio x Persona
              </label>
              <input 
                required
                type="number"
                className="input-bento w-full"
                value={formData.precio}
                onChange={e => setFormData({ ...formData, precio: Number(e.target.value) })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest opacity-40 flex items-center gap-2">
                <Users size={12} /> Jugadores
              </label>
              <select 
                className="input-bento w-full appearance-none"
                value={formData.jugadoresNecesarios}
                onChange={e => setFormData({ ...formData, jugadoresNecesarios: Number(e.target.value) })}
              >
                <option value={10}>5 v 5 (10 jug.)</option>
                <option value={12}>6 v 6 (12 jug.)</option>
                <option value={14}>7 v 7 (14 jug.)</option>
                <option value={22}>11 v 11 (22 jug.)</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold uppercase tracking-widest opacity-40">Intensidad</label>
              <span className="text-neon-text font-bold uppercase tracking-widest text-[10px]">{formData.intensidad}/10</span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="10" 
              className="w-full accent-neon-bg bg-white/5 h-2 rounded-lg outline-none cursor-pointer"
              value={formData.intensidad}
              onChange={e => setFormData({ ...formData, intensidad: Number(e.target.value) })}
            />
          </div>

          <button 
            type="submit"
            className="w-full py-5 bg-neon-bg text-black font-black uppercase italic rounded-2xl tracking-tighter text-lg flex items-center justify-center gap-2 mt-8 neon-glow transform transition-transform active:scale-95"
          >
            Crear Partido <Zap size={24} strokeWidth={3} />
          </button>
          
          <p className="text-[10px] text-center opacity-40 font-bold uppercase tracking-widest">
            Al crear el partido, se notificará a todo el equipo
          </p>
        </form>
      </div>
    </motion.div>
  );
}
