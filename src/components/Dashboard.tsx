import { motion } from 'motion/react';
import { Calendar, MapPin, Users, Zap, Share2, PlusCircle } from 'lucide-react';
import { Match } from '../types';

export default function Dashboard({ setShowOrganize, matches }: { setShowOrganize: (show: boolean) => void, matches: Match[] }) {
  const currentMatch = matches[0];

  return (
    <div className="space-y-6">
      {/* Current Match Hero */}
      <section className="space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-[0.2em] opacity-50 italic">Próximo Partido</h2>
        {currentMatch ? (
          <div className="card-bento relative overflow-hidden group min-h-[220px] flex flex-col justify-between">
            <div className="absolute inset-0 z-0">
              <img 
                src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=600&auto=format&fit=crop" 
                className="w-full h-full object-cover opacity-30 grayscale transition-transform duration-700 group-hover:scale-110"
                alt="Stadium"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            </div>

            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="flex justify-between items-start">
                <div className="bg-neon-bg/20 text-neon-text border border-neon-bg/30 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  Confirmado
                </div>
                <button className="text-white/60 hover:text-white flex items-center gap-1 text-[10px] uppercase font-bold tracking-widest">
                  <Share2 size={12} /> Invitar
                </button>
              </div>

              <div className="mt-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-neon-bg">{currentMatch.hora}</span>
                  <span className="text-xl font-bold opacity-60 uppercase italic">
                    {currentMatch.fecha.split('-').reverse().join('/')}
                  </span>
                </div>
                <h3 className="text-2xl font-bold uppercase tracking-tighter leading-none mt-1">{currentMatch.cancha}</h3>
                <div className="flex items-center gap-4 mt-4 text-white/60">
                  <div className="flex items-center gap-1 text-xs">
                    <MapPin size={14} className="text-neon-text" /> 
                    Villa el Salvador, Lima
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="card-bento flex flex-col items-center justify-center py-12 text-center space-y-4 border-dashed border-white/10">
            <Calendar size={48} className="opacity-10" />
            <p className="text-xs opacity-40 uppercase tracking-widest font-bold">No hay partidos programados</p>
            <button 
              onClick={() => setShowOrganize(true)}
              className="text-neon-text text-[10px] font-black uppercase tracking-widest border border-neon-bg/20 px-4 py-2 rounded-xl"
            >
              Organizar Ahora
            </button>
          </div>
        )}
      </section>

      {/* Squad Status Bento Row */}
      <section className="grid grid-cols-1 gap-4">
        <div className="card-bento flex flex-col justify-between h-[140px]">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold mb-2">Team Stream • Live</p>
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-card-bg bg-zinc-800 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=player${i}`} alt="player" />
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-card-bg bg-zinc-900 flex items-center justify-center text-[10px] font-bold text-neon-text">
                  +8
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xl font-black italic">8/12</p>
              <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold">Listos</p>
            </div>
          </div>
          
          <div className="space-y-2">
             <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
               <span className="opacity-40">Nivel de Intensidad</span>
               <span className="text-neon-text">Pro Level</span>
             </div>
             <div className="progress-bar">
               <div className="progress-fill w-[80%]" />
             </div>
          </div>
        </div>
      </section>

      {/* Upcoming Matches */}
      <section className="space-y-3 pb-8">
        <div className="flex justify-between items-end">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] opacity-50 italic">Lista de Partidos</h2>
          <button className="text-[10px] font-bold text-neon-text uppercase tracking-widest hover:underline">Ver Calendario</button>
        </div>
        
        <div className="space-y-3">
          {matches.length <= 1 ? (
            <p className="text-[10px] text-center opacity-20 uppercase font-bold py-4">Sin más partidos en la lista</p>
          ) : (
            matches.slice(1).map((match, i) => {
              const [year, month, day] = match.fecha.split('-');
              const months: Record<string, string> = { '01': 'ENE', '02': 'FEB', '03': 'MAR', '04': 'ABR', '05': 'MAY', '06': 'JUN', '07': 'JUL', '08': 'AGO', '09': 'SET', '10': 'OCT', '11': 'NOV', '12': 'DIC' };
              
              return (
                <motion.div 
                  key={match.id || i}
                  whileHover={{ x: 5 }}
                  className="bg-zinc-900/40 border border-white/5 rounded-2xl p-4 flex items-center gap-6 cursor-pointer group"
                >
                  <div className="text-center w-10">
                    <p className="text-[10px] font-bold opacity-40">{months[month] || 'MES'}</p>
                    <p className="text-xl font-black">{day || '--'}</p>
                  </div>
                  <div className="h-8 w-px bg-white/10" />
                  <div className="flex-grow">
                    <h4 className="font-bold group-hover:text-neon-text transition-colors uppercase tracking-tight">{match.cancha}</h4>
                    <p className="text-[10px] opacity-40 uppercase tracking-widest font-bold">{match.hora} • {match.jugadoresNecesarios} Jugadores</p>
                  </div>
                  <Zap size={16} className="opacity-20 group-hover:opacity-100 group-hover:text-neon-text transition-all" />
                </motion.div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
