import { motion } from 'motion/react';
import { Search, UserPlus, MoreVertical, CheckCircle, Clock, Users } from 'lucide-react';
import { Player } from '../types';

export default function TeamList({ players, loading }: { players: Player[], loading: boolean }) {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <div className="w-10 h-10 border-4 border-neon-bg border-t-transparent rounded-full animate-spin" />
        <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">Cargando Equipo...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-24">
      <div className="space-y-2">
        <h2 className="text-3xl font-black uppercase italic tracking-tighter">Gestión del <span className="text-neon-text">Equipo</span></h2>
        <p className="text-sm opacity-60">Finaliza tu plantilla para el próximo partido.</p>
      </div>

      <div className="flex gap-2">
        <div className="relative flex-grow">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30" />
          <input 
            className="input-bento w-full pl-12 placeholder:opacity-30 uppercase tracking-widest text-xs" 
            placeholder="Añadir nuevos integrantes..."
          />
        </div>
        <button className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 hover:bg-white/10 transition-colors">
          <UserPlus size={20} className="text-neon-text" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="card-bento p-4 flex flex-col justify-between">
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">Activos</p>
          <p className="text-3xl font-black text-neon-text">{players.length}</p>
        </div>
        <div className="card-bento p-4 flex flex-col justify-between">
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">Pendientes</p>
          <p className="text-3xl font-black text-white/40">04</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-center px-2">
          <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Jugador</span>
          <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Estado</span>
        </div>
        
        {players.length === 0 ? (
          <div className="card-bento border-dashed border-white/10 flex flex-col items-center justify-center py-12 text-center space-y-4">
             <Users size={48} className="opacity-10" />
             <p className="text-xs opacity-40 uppercase tracking-widest font-bold">No hay jugadores registrados</p>
          </div>
        ) : (
          players.map((player) => (
            <motion.div 
              key={player.id}
              whileHover={{ scale: 1.01 }}
              className="bg-white/5 border border-white/5 p-4 rounded-3xl flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-zinc-800 border border-white/10 overflow-hidden relative">
                  <img 
                    src={player.fotoUrl || `https://i.pravatar.cc/150?u=${player.id}`} 
                    alt={player.nombre}
                    className={`w-full h-full object-cover ${!player.statusConfirmacion ? 'grayscale' : ''}`}
                  />
                  {player.statusConfirmacion && (
                    <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-neon-bg neon-glow" />
                  )}
                </div>
                <div>
                  <h4 className="font-bold">{player.nombre}</h4>
                  <p className="text-[10px] opacity-40 uppercase tracking-widest font-bold">{player.posicion} • #{player.dorsal}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {player.statusConfirmacion ? (
                  <CheckCircle size={20} className="text-neon-text" />
                ) : (
                  <Clock size={20} className="text-white/20" />
                )}
                <button className="text-white/20 hover:text-white">
                  <MoreVertical size={20} />
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
