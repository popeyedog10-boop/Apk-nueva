import { motion } from 'motion/react';
import { CreditCard, AlertCircle, Share2, Wallet } from 'lucide-react';
import { Player } from '../types';

interface Summary {
  totalCost: number;
  recaudado: number;
  progress: number;
  debt: number;
  confirmedCount: number;
  totalRequired: number;
}

export default function PaymentsView({ summary, players, onToggle }: { summary: Summary, players: Player[], onToggle: (id: string, current: boolean) => void }) {
  return (
    <div className="space-y-6 pb-24">
      <div className="space-y-2">
        <h2 className="text-3xl font-black uppercase italic tracking-tighter">Resumen <span className="text-neon-text">Financiero</span></h2>
        <p className="text-sm opacity-60">Control de recaudación para el próximo partido.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="card-bento flex flex-col justify-between h-[160px]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">Recaudado</p>
            <div className="mt-1">
              <span className="text-2xl font-black text-neon-text">${summary.recaudado}</span>
              <span className="text-sm opacity-40"> / ${summary.totalCost}</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${summary.progress}%` }} />
            </div>
            <p className="text-[10px] font-bold text-neon-text text-right uppercase italic">{Math.round(summary.progress)}% Completado</p>
          </div>
        </div>

        <div className="card-bento flex flex-col justify-between h-[160px] border-white/10">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">Deuda Restante</p>
            <p className="text-2xl font-black text-white mt-1">${summary.debt}</p>
          </div>
          <div className="flex items-center gap-2 p-2 bg-red-500/10 rounded-xl border border-red-500/20">
            <AlertCircle size={14} className="text-red-400" />
            <p className="text-[10px] font-bold uppercase text-red-300">Pendiente</p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center px-2">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-40 italic">Pagos del Equipo</h3>
        <button className="flex items-center gap-2 bg-neon-bg text-black px-4 py-2 rounded-xl text-[10px] font-black italic uppercase tracking-tighter neon-glow transition-transform active:scale-95">
          <Share2 size={12} strokeWidth={3} /> Recordar a todos
        </button>
      </div>

      <div className="space-y-3">
        {players.map((player) => (
          <div 
            key={player.id}
            className="bg-white/5 border border-white/5 p-4 rounded-3xl flex items-center justify-between group hover:border-white/10 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-white/10 overflow-hidden relative grayscale-0 group-hover:grayscale transition-all">
                <img src={player.fotoUrl || `https://i.pravatar.cc/150?u=${player.id}`} alt="player" className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-bold text-sm">{player.nombre}</h4>
                <p className={`text-[10px] uppercase font-bold tracking-widest ${player.statusConfirmacion ? 'text-neon-text' : 'text-white/20'}`}>
                  {player.statusConfirmacion ? 'Pagado por Venmo' : 'Pendiente'}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className={`text-sm font-black ${player.statusConfirmacion ? 'text-neon-text' : 'text-white/20'}`}>$1200</p>
              </div>
              <button 
                onClick={() => onToggle(player.id!, player.statusConfirmacion)}
                className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${player.statusConfirmacion ? 'bg-neon-bg' : 'bg-white/10'}`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 ${player.statusConfirmacion ? 'right-1' : 'left-1'}`} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
